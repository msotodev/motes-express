import { Visibility, Weather } from "./enums.js";
import type { NewNote } from "./types.js";

const parserComment = (commentFromRequest: any): string => {
    if (!commentFromRequest || !isString(commentFromRequest)) {
        throw new Error('Incorrect or missing comment');
    }

    return commentFromRequest;
}

const parserDate = (dateFromRequest: any): string => {
    if (!dateFromRequest || !isString(dateFromRequest) || !isDate(dateFromRequest)) {
        throw new Error('Incorrect or missing date: ' + dateFromRequest);
    }

    return dateFromRequest;
}

const parseWeather = (weatherFromRequest: any): Weather => {
    if (!weatherFromRequest || !isString(weatherFromRequest) || !isWeather(weatherFromRequest)) {
        throw new Error('Incorrect or missing weather: ' + weatherFromRequest);
    }

    return weatherFromRequest;
}

const parseVisibility = (visibilityFromRequest: any): Visibility => {
    if (!visibilityFromRequest || !isString(visibilityFromRequest) || !isVisibility(visibilityFromRequest)) {
        throw new Error('Incorrect or missing visibility: ' + visibilityFromRequest);
    }

    return visibilityFromRequest;
}

const isVisibility = (param: any): param is Visibility => Object.values(Visibility).includes(param);

const isWeather = (param: any): param is Weather => Object.values(Weather).includes(param);

const isDate = (date: string): boolean => Boolean(Date.parse(date));

const isString = (text: any): text is string => {
    return typeof text === 'string' || text instanceof String;
}

export const toNewNote = (object: any): NewNote => {
    const newNote: NewNote = {
        comment: parserComment(object.comment),
        date: parserDate(object.date),
        weather: parseWeather(object.weather),
        visibility: parseVisibility(object.visibility)
    };

    return newNote;
}