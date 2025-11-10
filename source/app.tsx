import {useEffect, useState} from 'react';
import {Box, Text} from 'ink';
import TextInput from 'ink-text-input';
import * as QRCode from 'qrcode';

type Props = {
	url: string | undefined;
};

export default function App({url = 'https://waifuvault.moe'}: Props) {
	const [qr, setQr] = useState("");
	const [realUrl, setRealUrl] = useState(url);

	useEffect(() => {
		const options = { type: "terminal", small: false };
		QRCode.toString(realUrl,options as QRCode.QRCodeToStringOptions).then(setQr);
	}, [realUrl, qr]);

	return (
		<Box flexDirection="column" justifyContent="center" alignItems="center">
			<Box>
				<Box paddingBottom={1} marginRight={1}>
					<Text>Enter URL:</Text>
				</Box>
				<TextInput value={realUrl} onChange={setRealUrl} />
			</Box>
			<Box>
				<Text color="green">
					{qr ? qr : "Generating QR Code"}
				</Text>
			</Box>
		</Box>
	);
}
