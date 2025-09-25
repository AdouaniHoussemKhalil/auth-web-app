import * as appsettings from '../appsettings.json';
export type Config = typeof appsettings;


let config: Config;

export const setConfig = (newConfig: Config) => {
    config = newConfig;
}

export const getConfig = () => {
    return config;
}