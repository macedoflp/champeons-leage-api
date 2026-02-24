import createApp from "./app";

const port = process.env.PORT;
const app = createApp();

app.listen(port, () => {
    console.log(`Server running in http://localhost:${port}`);
});