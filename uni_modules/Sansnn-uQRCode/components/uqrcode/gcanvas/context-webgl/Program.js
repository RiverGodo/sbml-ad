import {getTransferedObjectUUID} from './classUtils';

const name = 'WebGLProgram';

function uuid(id) {
    return getTransferedObjectUUID(name, id);
}

export default class WebGLProgram {
    static uuid = uuid;
    className = name;

    constructor(id) {
        this.id = id;
    }

    uuid() {
        return uuid(this.id);
    }
}