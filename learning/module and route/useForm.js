
const useForm = (req, res) => {
    res.writeHead(200, {"Content-Type":"text/html"});
    res.write(`
        <h2>Registration Form</h2>

        <form action="/submit" method="POST">

            <label for="name">Name:</label>
            <input type="text" id="name" name="name" placeholder="Enter your name" required>
            <br><br>

            <label for="email">Email:</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" required>
            <br><br>

            <label for="password">Password:</label>
            <input type="password" id="password" name="password" placeholder="Enter password" required>
            <br><br>

            <label for="gender">Gender:</label>
            <select id="gender" name="gender">
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
            </select>
            <br><br>

            <button type="submit">Register</button>

        </form>
    `);
};

module.exports = useForm;
