import { IAppointment, IItem, IUser } from "./types";

export interface IContact extends IItem {
  user: IUser;
  comment?: string;
  last_appointment?: IAppointment;
  birth_day?: string;
}

export interface IStatisticsGroup {
  group: string;
  percentage: number;
  total: number;
}

export interface IServiceStatisticsGroup extends IStatisticsGroup {
  clients: number;
  workTime: number;
  totalGain: number;
}

export interface IStatistics {
  gain: number;
  totalClients: number;
  growthRate?: number;
  byType: IStatisticsGroup[];
  byAge: IStatisticsGroup[];
  byGender: IStatisticsGroup[];
  byDistrict: IStatisticsGroup[];
  byService: IServiceStatisticsGroup[];
}
