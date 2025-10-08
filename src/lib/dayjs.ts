import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

export type { ConfigType } from "dayjs";

export type Dayjs = dayjs.Dayjs;

export default dayjs;
