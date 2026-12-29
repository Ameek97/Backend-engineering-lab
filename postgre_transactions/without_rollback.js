 const pool = require("./connection");

const transaction = async () => {

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        await client.query( "UPDATE bank SET balance = balance - 100 WHERE id = 1" );
        console.log("100 deducted from account 1");


        throw new Error("Deliberate error");

        await client.query( "UPDATE bank SET balance = balance + 100 WHERE id = 2" );
        console.log("100 added to account 2");


        await client.query("COMMIT");

    } catch (err) {

        await client.query("ROLLBACK");

        console.log("ERROR:", err.message);
        console.log("Transaction rolled back");

        const res1 = await client.query("SELECT * FROM bank WHERE id = 1");
        const res2 = await client.query("SELECT * FROM bank WHERE id = 2");

        console.log(res1.rows[0], res2.rows[0]);

    } finally {
        client.release();
    }
};

const main = async () => {
    console.log("Transaction started");

    try { await transaction();
          console.log("Transaction ended");
    } finally {
        await pool.end(); }

        
};

main().catch(console.error);