import connection from "../db.js";

export async function getUsers(req, res) {
    const [users] = await connection.query(
        "SELECT * FROM users;"
    )
    res.status(200).json({
        message     : "Get all users",
        data        : users,
        ok          : true
    })
}