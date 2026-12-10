const express = require('express')
const multer = require("multer")
const path = require("path")
const fs = require("fs")
const os = require('os');
const cors = require('cors')    
const app = express()





// Fejlesztéshez (bármely origin engedélyezése):
app.use(cors());

// Vagy konkrét címekre szűkítve (ajánlott):

function getLocalIp(fallback = '11.0.0.198') {
  const interfaces = os.networkInterfaces();

  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      // Csak IPv4 és nem belső loopback (127.0.0.1) cím
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }

  return fallback;
}

const HOST = getLocalIp('11.0.0.198');
const PORT = 9091
app.use(
  cors({
    origin: ['http://localhost:5173', `$http://{HOST}:5174`, 'http://localhost:5174'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);


const kepMappa = path.join(__dirname, 'uploads', 'kepek')
fs.mkdirSync(kepMappa, {recursive: true})



app.use('/kepek', express.static(kepMappa))

// --- Képfeltöltés ---
//hova és milyen fájlnévvel
const tarhely = multer.diskStorage({
    destination: kepMappa,
    filename: (_req, file, cb) => {
        const datum = new Date(Date.now()).toLocaleDateString('sv-SE')
        cb(null, `${datum}-${file.originalname}`)
    } 
})

// maga a feltöltés, max 50MB és csak jpg, jpeg, png és webp formátumokat enged
const feltoltes = multer({
    storage: tarhely,
    limits: {fileSize: 1024* 1024 * 1024},
    fileFilter: (_req, file, cb) => {
        const kiterjesztes = path.extname(file.originalname).toLowerCase();
        cb(null, ['.cs', '.zip', '.rar', '.txt', '.js', '.rs', '.sql',  '.jsx', '.css', '.html', '.json', '.png', '.jpg' , '.jpeg', '.webp', '.svg', '.avif', '.gif'].includes(kiterjesztes));
    } 
})

// --- VÉGPONTOK - ENDPOINTS ---
app.post('/api/kepek', feltoltes.single('kep'), async (req, res) => {
    if(!req.file){
        return res.status(400).json({error: "Válasz .txt, .cs, .zip, .rar ... stb fájlt!"})
    }

    const kep =  req.file
    console.log(kep);
    
    try {
        
        return res.status(201).json({message: 'sikeres fájl átküldés'})

    } catch (err) {
        console.log(err);
        return res.status(500).json({error: 'Nem sikerült átküldeni a fájlt'})
    }
})






const startServer = async () => {
    try {
       
        app.listen(PORT, HOST, () => {
            console.log(`A szerver elindult: http://${HOST}:${PORT}`)
        })
    } catch (hiba) {
        console.error('Indítási hiba:', hiba.message)
       
        process.exitCode = 1
    }
}

startServer()
