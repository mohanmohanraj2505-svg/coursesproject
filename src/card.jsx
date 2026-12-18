
function Cart({ items }) {
if (items.length === 0) {
return <p>No courses selected yet.</p>;
}
const total = items.reduce((sum, c) => sum + c.price, 0);
return (
<div>
<h3>Your courses ({items.length})</h3>
<ul>
{items.map((c) => (<li key={c.id}>
{c.title}</li>
        ))}
    </ul>
<p>
        <b>Total: ₹{total}</b></p>
    </div>
);
}

export default Cart;
