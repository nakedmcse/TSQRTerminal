#!/usr/bin/env node
import {render} from 'ink';
import meow from 'meow';
import App from './app.js';

const cli = meow(
	`
	Usage
	  $ TSQRTerminal

	Options
		--url  URL to prerender

	Examples
	  $ TSQRTerminal --url=https://waifuvault.moe
`,
	{
		importMeta: import.meta,
		flags: {
			url: {
				type: 'string',
			},
		},
	},
);

render(<App url={cli.flags.url} />);
