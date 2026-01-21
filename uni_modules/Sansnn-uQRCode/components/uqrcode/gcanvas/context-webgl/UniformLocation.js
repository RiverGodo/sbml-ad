import {getTransferedObjectUUID} from './classUtils';

const name = 'WebGLUniformLocation';

function uuid(id) {
    return getTransferedObjectUUID(name, id);
}

export default class WebGLUniformLocation {
    static uuid = uuid;
    className = name;

    constructor(id, type) {
        this.id = id;
        this.type = type;
    }

    uuid() {
        return uuid(this.id);
    }
}