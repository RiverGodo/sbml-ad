import {getTransferedObjectUUID} from './classUtils';

const name = 'WebGLBuffer';

function uuid(id) {
    return getTransferedObjectUUID(name, id);
}

export default class WebGLBuffer {
    static uuid = uuid;
    className = name;

    constructor(id) {
        this.id = id;
    }

    uuid() {
        return uuid(this.id);
    }
}