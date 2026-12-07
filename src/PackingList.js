import { useState } from "react";

export default function PackingList({ items, onDeleteItems, onCheckBox, onReset }) {
    const [order, setOrder] = useState('input');
    let newItems = items.map((item, indx) => { return { ...item, indx } });
    if (order === 'description') newItems = [...items].sort((a, b) => a.description.localeCompare(b.description));
    if (order === 'status') newItems = [...items].sort((a, b) => a.packed - b.packed);

    // function handleReset() {
    //   items.splice(0)
    // }

    return <div className="list">
        <ul>
            {
                newItems.map(item => <Item item={item} key={item.id} onCheckBox={onCheckBox} onDeleteItems={onDeleteItems} />)
            }
        </ul>
        <div className="actions">
            <select value={order} onChange={(e) => setOrder(() => e.target.value)}>
                <option value='input'>SORT BY INPUT ORDER</option>
                <option value='description'>SORT BY DESCRIPTION</option>
                <option value='status'>SORT BY PACKED STATUS</option>
            </select>
            <button onClick={onReset}>CLEAR LIST</button>
        </div>
    </div>
};

function Item({ item, onDeleteItems, onCheckBox }) {
    const { description, quantity, packed } = item;

    return <li>
        <input type="checkbox" value={item.packed} onChange={() => onCheckBox(item.id)}></input>
        <span style={packed ? { textDecoration: "line-through" } : {}}>{quantity} {description}</span>
        <button onClick={() => onDeleteItems(item.id)}>❌</button>
    </li>
}