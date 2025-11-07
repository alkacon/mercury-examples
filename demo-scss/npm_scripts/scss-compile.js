/*
 * This program is part of the OpenCms Mercury Template.
 *
 * Copyright (c) Alkacon Software GmbH & Co. KG (http://www.alkacon.com)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */


'use strict';

const argv = require('minimist')(process.argv.slice(2));
const sass = require('sass');
const fs = require('node:fs');
const path = require('node:path');

const options = {
    syntax: "scss",
    // style: "compressed", // in the current pipeline the compression is done with clean-css in the following NPM build step
    sourceMap: false,
    verbose: true
};

// create output directory or use existing
function ensureDir(outputDir) {
    console.log(" creating dir: " + outputDir);
    try {
        fs.mkdirSync(outputDir, { recursive: true });
    } catch (e) {
        if (e.code !== 'EEXIST') throw e;
    }
}

function compileScss(inputFile, outputFile) {
    try {
        let inFile = path.normalize(process.cwd() + "/" + inputFile);
        let outFile = path.normalize(process.cwd() + "/" + outputFile);
        if (fs.existsSync(inFile)) {
            console.log("Compiling CSS as SCSS");
            console.log("  inputFile: " + path.basename(inFile));
            console.log(" outputFile: " + outputFile);
            const scssStr = fs.readFileSync(inFile).toString()
            const result = sass.compileString(scssStr, options);
            ensureDir(path.dirname(outFile));
            fs.writeFileSync(outFile, result.css);
        } else {
            console.error("Input file not found: " + inFile);
            console.error("in working directory: " + process.cwd());
        }
      } catch (err) {
        console.error("Exception compiling CSS: " + path.basename(inFile));
        console.error(err);
      }
}

if (argv.inputFile && argv.outputFile) {
    compileScss(argv.inputFile, argv.outputFile);
}
