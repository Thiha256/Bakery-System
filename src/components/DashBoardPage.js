// why is it empty here....

const orderStatusLabels = {
  "Pending": "Pending orders" ,
  "Baking": "Currently baking",
  "Ready": "Ready for Collection"
};

function Dashboard({ orders }) {
  return(
    <div>
      <h1>Order Overview</h1>
      <OrderOverview orders={orders}/>
    </div>
  )
}

function OrderOverview({ orders }) {
  const todayDate = new Date().toLocaleDateString('en-CA');

  return(
    <div style={{display: "flex", gap: "10px"}}>
      {Object.keys(orderStatusLabels).map((option) => (
        <OrderCard 
            key={option}
            title={orderStatusLabels[option]}
            count={orders.filter((order) => order.status === option).length}
            />
          ))}
      <OrderCard
          title="Due Today"
          count={orders.filter((order) => order.collectionDate === todayDate).length}/>

    </div>
  );
}

function OrderCard({ title, count }) {
  return(
    <div style={{border: "1px solid grey", paddingInline: "10px"}}>
      <p>{title}</p>
      <h1>{count}</h1>
    </div>
  )
}

export default Dashboard;