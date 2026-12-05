import { createApp } from "./app.js";
import { config } from "./config.js";
import { createContainer } from "./container.js";

const app = createApp(createContainer());

app.listen(config.serverPort, config.serverHost, () => {
	console.log(
		`Server is running on http://${config.serverHost}:${config.serverPort}`,
	);
});
