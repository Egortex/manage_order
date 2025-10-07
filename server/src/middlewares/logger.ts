import { Request, Response, NextFunction } from "express";

const ANSI = {
	reset: "\x1b[0m",
	bold: "\x1b[1m",
	cyan: "\x1b[36m",
	blue: "\x1b[34m",
	green: "\x1b[32m",
	yellow: "\x1b[33m",
	red: "\x1b[31m",
	magenta: "\x1b[35m",
	gray: "\x1b[90m",
};

const methodColorMap: Record<string, string> = {
	GET: ANSI.blue,
	POST: ANSI.green,
	PUT: ANSI.yellow,
	PATCH: ANSI.yellow,
	DELETE: ANSI.red,
};

function colorStatus(code: number): string {
	if (code >= 500) return ANSI.red;
	if (code >= 400) return ANSI.yellow;
	if (code >= 300) return ANSI.blue;
	return ANSI.green; // 2xx и ниже
}

export function requestLogger(req: Request, res: Response, next: NextFunction) {
	const started = process.hrtime.bigint();
	const methodColor = methodColorMap[req.method] ?? ANSI.gray;
	const statusClr = colorStatus(res.statusCode);

	res.on("finish", () => {
		const ended = process.hrtime.bigint();
		const ms = Number(ended - started) / 1_000_000;
		console.log(
			`${ANSI.bold}${methodColor}${req.method}${ANSI.reset} ` +
				`${ANSI.cyan}${req.originalUrl}${ANSI.reset} -> ` +
				`${ANSI.bold}${statusClr}${res.statusCode}${ANSI.reset} ` +
				`(${ANSI.magenta}${ms.toFixed(2)} ms${ANSI.reset})`,
		);
	});

	next();
}
