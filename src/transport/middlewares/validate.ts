import type { RequestHandler } from "express";
import type { ZodType } from "zod";

interface ValidateSchemas {
	body?: ZodType;
	params?: ZodType;
	query?: ZodType;
}

export function validate(schemas: ValidateSchemas): RequestHandler {
	return (req, res, next) => {
		if (schemas.params) {
			const result = schemas.params.safeParse(req.params);

			if (!result.success) {
				res.status(400).json({
					message: "Validation Error!",
					errors: formatIssues(result.error.issues),
				});
				return;
			}

			req.params = result.data as typeof req.params;
		}

		if (schemas.query) {
			const result = schemas.query.safeParse(req.query);

			if (!result.success) {
				res.status(400).json({
					message: "Validation Error!",
					errors: formatIssues(result.error.issues),
				});
				return;
			}

			Object.defineProperty(req, "query", {
				value: result.data,
				writable: true,
				configurable: true,
				enumerable: true,
			});
		}

		if (schemas.body) {
			const result = schemas.body.safeParse(req.body);

			if (!result.success) {
				res.status(422).json({
					message: "Validation Error!",
					errors: formatIssues(result.error.issues),
				});
				return;
			}

			req.body = result.data;
		}

		next();
	};
}

function formatIssues(issues: { path: PropertyKey[]; message: string }[]) {
	return issues.map((issue) => ({
		field: issue.path.map(String).join("."),
		message: issue.message,
	}));
}
