const pool = require("./connection");

// 100 rs reduced from one and not added to other

const transaction = async () => {

    const client = await pool.connect();

    try {
        await client.query(
            "UPDATE bank SET balance = balance - 100 WHERE id = 1");

        console.log("100 deducted from account 1");

        throw new Error("Deliberate error");

        await client.query(
            "UPDATE bank SET balance = balance + 100 WHERE id = 2" );
        
    } catch (err) {
        console.log("ERROR:", err.message);

        const res1 = await client.query("SELECT * FROM bank WHERE id = 1");
        const res2 = await client.query("SELECT * FROM bank WHERE id = 2");
      
        console.log(res1.rows[0], res2.rows[0]);

    } finally {
        client.release();
    }
};

const main= async() =>{

console.log("transaction started");
await transaction();
console.log("transaction ended");


}

main();