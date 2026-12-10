import { useState } from 'react'

export default function KepFeltoltes({ targetIp }) {
    const [fajl, setFajl] = useState(null)
    const [feltoltes, setFeltoltes] = useState(false)
    const [hiba, setHiba] = useState('')
    const [uzenet, setUzenet] = useState('')
    console.log(targetIp);
    const fajlKivalasztva = (event) => {
        setFajl(event.target.files[0])
        setHiba('')
        setUzenet('')
    }

    console.log(fajl, hiba);
    const kepKuldese = async (event) => {
        event.preventDefault()

        const urlap = event.currentTarget

        setHiba('')
        setUzenet('')

        if (!fajl) {
            setHiba('Válassz ki egy fájlt!')
            return
        }

        if (fajl.size > 1024 * 1024 * 1024) {
            setHiba('A fájl mérete legfeljebb 1GB lehet')
            return
        }

        const formData = new FormData()
        formData.append('kep', fajl)
        //console.log(formData);
        try {
            setFeltoltes(true)
            const res = await fetch(`http://${targetIp}:9091/api/kepek`, {
                method: 'POST',
                body: formData
            })
            //console.log(res);
            if (!res.ok) {
                const valasz = await res.json()
                throw new Error(valasz.error || 'Nem sikerült feltölteni a fájlt')
            }
            const valasz = await res.json()
            setUzenet(valasz.message)
            setFajl(null)
            urlap.reset()


        } catch (err) {
            setHiba(err.message)
        } finally {
            setFeltoltes(false)
        }
    }



    return (
        <section className="feltoltes-panel">
            <h2>Új fájl feltöltése</h2>
            <form onSubmit={kepKuldese} >
                <label htmlFor="kep">Válassz egy fájlt a gépedről</label>
                <div className="urlap-sor">
                    <input type="file" id="kep" accept=".rar, .zip, .rs, .sql,  .cs, .txt, .js, .jsx, .css, .html, .json, .png, .jpg, .jpeg, .webp, .svg, .avif, .gif" onChange={fajlKivalasztva} />
                    <button type="submit" disabled={feltoltes || !targetIp || !fajl }>{!targetIp || !fajl ? 'Válassz személyt és egy fájlt ki' : feltoltes ? 'Feltöltés...' : 'Fájl feltöltése'}
                    </button>
                </div>
                <p id='fajl-sugo' className='sugo'>cs, txt, zip, rar, rs, sql, js, jsx, css, html, json, png, jpg, jpeg, webp, svg, avif, gif - Legfeljebb 1GB</p>
                {hiba && <p className='hiba' role='alert'>{hiba}</p>}
                {uzenet && <p className='siker' role='alert'>{uzenet}</p>}
            </form>
        </section>
    )
}