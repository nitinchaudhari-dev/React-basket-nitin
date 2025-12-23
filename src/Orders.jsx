import { useSelector } from "react-redux";

function Orders() {
  const orderProduct = useSelector(globalState => globalState.Orders);

  const styles = {
    outerWrapper: {
      minHeight: '100vh', // Full screen height
      padding: '40px 40px',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      marginTop: '80px',
      
    },
    header: {
      textAlign: 'center',
      color: '#222',
      marginBottom: '40px',
      fontSize: '36px',
      fontWeight: '700',
    },
    ordersGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)', // 4 cards per row
      gap: '32px',
      justifyContent: 'center',
      width: '100%',
    },
    orderEntry: {
      backgroundColor: '#ffffff',
      padding: '24px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
    },
    orderInfo: {
      marginBottom: '16px',
      borderBottom: '1px solid #e0e0e0',
      paddingBottom: '12px',
      fontSize: '16px',
      color: '#333',
      textAlign: 'center',
      fontWeight: '500',
    },
    orderItemsList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      flexGrow: 1,
    },
    orderItem: {
      backgroundColor: '#f9fafb',
      marginBottom: '10px',
      borderRadius: '8px',
      padding: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '14px',
      color: '#333',
    },
    orderImage: {
      width: '60px',
      height: '60px',
      objectFit: 'cover',
      borderRadius: '5px',
    },
    itemDetails: {
      display: 'flex',
      flexDirection: 'column',
    },
    totalPaid: {
      marginTop: '15px',
      fontWeight: '600',
      color: '#2e7d32',
      fontSize: '16px',
      textAlign: 'right',
    },
    noOrders: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '80vh',
      fontSize: '24px',
      color: '#777',
      fontWeight: '500',
      textAlign: 'center',
      flexDirection: 'column',
    },
  };

  const orderItemsList = orderProduct.map((orders, index) => (
    <li key={index} style={styles.orderEntry}>
      <div style={styles.orderInfo}>
        <p><strong>Order ID:</strong> {index + 1}</p>
        <p><strong>Date:</strong> {orders.date}</p>
      </div>
      <ul style={styles.orderItemsList}>
        {orders.items.map((item, idx) => (
          <li key={idx} style={styles.orderItem}>
            <img src={item.image} alt={item.name} style={styles.orderImage} />
            <div style={styles.itemDetails}>
              <p><strong>{item.name}</strong></p>
              <p>Price: ₹{item.price.toFixed(2)}</p>
              <p>Qty: {item.quantity}</p>
              <p>Total: ₹{(item.price * item.quantity).toFixed(2)}</p>
            </div>
          </li>
        ))}
      </ul>
      <p style={styles.totalPaid}>Total Paid: ₹{orders.finalPrice.toFixed(2)}</p>
    </li>
  ));

  return (
    <div style={styles.outerWrapper}>
      <h2 style={styles.header}>🧾 Your Order History</h2>
      {orderProduct.length === 0 ? (
        <div style={styles.noOrders}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png"
            alt="No Orders"
            style={{ width: '300px', marginBottom: '20px', opacity: 0.8,backgroundColor:"blue" }}
          />
          🛒 No purchase History available
        </div>
      ) : (
        <ul style={styles.ordersGrid}>{orderItemsList}</ul>
      )}
    </div>
  );
}

export default Orders;
