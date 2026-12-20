// deployment script
// build the project into dist/
// connect to the server over secure ftp
// wipe the old index.html and assets/ content
// replace with the new build

import * as ftp from "basic-ftp";
import {execSync} from "node:child_process";

const {FTP_HOST, FTP_USER, FTP_PASS, REMOTE_DIR = "public_html"} = process.env;

async function deploy() {
    console.log("Building project");
    execSync("npm run build", {stdio: "inherit"});
}