import {getTransferedObjectUUID} from './classUtils';

const name = 'WebGLFrameBuffer';

function uuid(id) {
    return getTransferedObjectUUID(name, id);
}

export default class WebGLFramebuffer {
    static uuid = uuid;
    className = name;

    constructor(id) {
        this.id = id;
    }

    uuid() {
        return uuid(this.id);
    }
}