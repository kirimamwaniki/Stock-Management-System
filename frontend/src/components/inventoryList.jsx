function InventoryList ({part}) {

    return <div className="inventory-page">

        <table className="inventory-table" >
            <tr >
                <th style={{border: "1px solid white"}}>Part No</th>
                <th style={{border: "1px solid white"}}>Shelf No</th>
                <th style={{border: "1px solid white"}}>Date Received</th>
                <th style={{border: "1px solid white"}}>Date Supplied</th>
                <th style={{border: "1px solid white"}}>Quantity</th>
                <th style={{border: "1px solid white"}}>Floor No</th>
                <th style={{border: "1px solid white"}}>Case No</th>
            </tr>

            <tr>
                <td>{part.partNo}</td>
                <td>{part.shelfNo}</td>
                <td>{part.dateReceived}</td>
                <td>{part.dateSupplied}</td>
                <td>{part.quantity}</td>
                <td>{part.floor}</td>
                <td>{part.caseNo}</td>
            </tr>
        </table>
    </div>
}

export default InventoryList