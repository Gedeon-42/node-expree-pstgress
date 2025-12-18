import joi, { ObjectSchema } from "joi";
import { Request, Response, NextFunction } from "express";
import { ResponseService } from "../utils";
const responseService = new ResponseService();

export enum Type {
  BODY = "body",
  PARAMS = "params",
  QUERY = "query",
}

interface JoiRequestType<T> {
  schema: ObjectSchema<T>;
  type: Type;
}

export const validationMiddleware = <T>({
  schema,
  type,
}: JoiRequestType<T>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const data = req[type];

    // If validating the request body, ensure it's a parsed JSON object
    if (type === Type.BODY && (data === undefined || typeof data !== "object")) {
      return responseService.response({
        res,
        statusCode: 400,
        message:
          "Invalid request body. Ensure Content-Type is 'application/json' and send valid JSON.",
        success: false,
      });
    }
    const validates = schema.validate(data);
    if (validates.error) {
      return responseService.response({
        res,
        statusCode: 400,
        data: validates.error.details,
        success: false,
      });
    }

    // assign the validated (and possibly coerced) value back to the request
    // so downstream handlers receive the sanitized data
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    req[type] = validates.value;

    return next();
  };
};
