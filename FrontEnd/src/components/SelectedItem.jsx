
export function SelectableItem({ item, isSelected, onSelect }) {
  return (
    <li
      className={`selectable-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(item.value)}
      role="option"
      aria-selected={isSelected}
    >
      <span className="radio-indicator">
        {isSelected ? '●' : '○'}
      </span>
      <div className="item-content">
        {item.content}
      </div>
    </li>
  );
}
