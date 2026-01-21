import {getTransferedObjectUUID} from './classUtils';

const name = 'WebGLRenderBuffer';

function uuid(id) {
    return getTransferedObjectUUID(name, id);
}

export default class WebGLRenderbuffer {
    static uuid = uuid;
    className = name;

    constructor(id) {
        this.id = id;
    }

    uuid() {
        return uuid(this.id);
    }
}