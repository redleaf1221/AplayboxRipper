const zlib = require('zlib')
const fs = require('fs')

console.log("aplaybox ripper by redleaf");
//get data using fiddler etc.
//get e using console.log->loadPMX
const decrypt = function (dat, e) {
    let o = new Uint8Array(dat);
    let r = e / 65536
        , s = 65535 & e
        , l = o.slice(0, s)
        , c = o.slice(s + r)
        , u = new Uint8Array(l.length + c.length);
    u.set(l);
    u.set(c, s);
    u[0] = 31;
    u[1] = 139;
    return u;
}

const leftToRightVector3 = function (e) {
        e[2] = -e[2]
    },
    leftToRightQuaternion = function (e) {
        e[0] = -e[0],
            e[1] = -e[1]
    },
    leftToRightEuler = function (e) {
        e[0] = -e[0],
            e[1] = -e[1]
    },
    leftToRightIndexOrder = function (e) {
        var t = e[2];
        e[2] = e[0],
            e[0] = t
    },
    leftToRightVector3Range = function (e, t) {
        var n = -t[2];
        t[2] = -e[2],
            e[2] = n
    },
    leftToRightEulerRange = function (e, t) {
        var n = -t[0]
            , i = -t[1];
        t[0] = -e[0],
            t[1] = -e[1],
            e[0] = n,
            e[1] = i
    }

const leftToRightModel = function (e) {
    if ("right" !== e.metadata.coordinateSystem) {
        e.metadata.coordinateSystem = "right";
        for (var n = 0; n < e.metadata.vertexCount; n++)
            leftToRightVector3(e.vertices[n].position),
                leftToRightVector3(e.vertices[n].normal);
        for (n = 0; n < e.metadata.faceCount; n++)
            leftToRightIndexOrder(e.faces[n].indices);
        for (n = 0; n < e.metadata.boneCount; n++)
            leftToRightVector3(e.bones[n].position);
        for (n = 0; n < e.metadata.morphCount; n++) {
            var i = e.morphs[n];
            if ("pmx" !== e.metadata.format || 1 === i.type)
                for (var r = 0; r < i.elements.length; r++)
                    leftToRightVector3(i.elements[r].position)
        }
        for (n = 0; n < e.metadata.rigidBodyCount; n++)
            leftToRightVector3(e.rigidBodies[n].position),
                leftToRightEuler(e.rigidBodies[n].rotation);
        for (n = 0; n < e.metadata.constraintCount; n++)
            leftToRightVector3(e.constraints[n].position),
                leftToRightEuler(e.constraints[n].rotation),
                leftToRightVector3Range(e.constraints[n].translationLimitation1, e.constraints[n].translationLimitation2),
                leftToRightEulerRange(e.constraints[n].rotationLimitation1, e.constraints[n].rotationLimitation2)
    }
}

const parsePmx = function (e, t) {
    console.log("parsing..."),
        console.time("parse");
    var n = {
        metadata: {}
    };
    n.metadata.format = "pmx",
        n.metadata.coordinateSystem = "left";
    return function () {
        var t = n.metadata;
        if (t.magic = e.metadata.magic,
        "PMX " !== t.magic)
            throw "PMX file magic is not PMX , but " + t.magic;
        if (t.version = e.metadata.version,
        2 !== t.version && 2.1 !== t.version)
            throw "PMX version " + t.version + " is not supported.";
        t.headerSize = e.metadata.headerSize,
            t.encoding = e.metadata.encoding,
            t.additionalUvNum = e.metadata.additionalUvNum,
            t.vertexIndexSize = e.metadata.vertexIndexSize,
            t.textureIndexSize = e.metadata.textureIndexSize,
            t.materialIndexSize = e.metadata.materialIndexSize,
            t.boneIndexSize = e.metadata.boneIndexSize,
            t.morphIndexSize = e.metadata.morphIndexSize,
            t.rigidBodyIndexSize = e.metadata.rigidBodyIndexSize,
            t.modelName = e.metadata.modelName,
            t.englishModelName = e.metadata.englishModelName,
            t.comment = e.metadata.comment,
            t.englishComment = e.metadata.englishComment
    }(),
        function () {
            var t = function (t) {
                var n = {};
                if (n.position = e.vertices[t].position,
                    n.normal = e.vertices[t].normal,
                    n.uv = e.vertices[t].uv,
                    n.auvs = e.vertices[t].auvs,
                    n.type = e.vertices[t].type,
                    i.boneIndexSize,
                0 === n.type) {
                    n.skinIndices = [];
                    for (var r = 0; r < e.vertices[t].skinIndices.length; r++)
                        n.skinIndices.push(e.vertices[t].skinIndices[r]);
                    n.skinWeights = [1]
                } else if (1 === n.type) {
                    n.skinIndices = [];
                    for (var a = 0; a < e.vertices[t].skinIndices.length; a++)
                        n.skinIndices.push(e.vertices[t].skinIndices[a]);
                    n.skinWeights = e.vertices[t].skinWeights
                } else if (2 === n.type) {
                    n.skinIndices = [];
                    for (var o = 0; o < e.vertices[t].skinIndices.length; o++)
                        n.skinIndices.push(e.vertices[t].skinIndices[o]);
                    n.skinWeights = e.vertices[t].skinWeights
                } else {
                    if (3 !== n.type)
                        throw "unsupport bone type " + n.type + " exception.";
                    n.skinIndices = [];
                    for (var s = 0; s < e.vertices[t].skinIndices.length; s++)
                        n.skinIndices.push(e.vertices[t].skinIndices[s]);
                    n.skinWeights = e.vertices[t].skinWeights,
                        n.skinC = e.vertices[t].skinC,
                        n.skinR0 = e.vertices[t].skinR0,
                        n.skinR1 = e.vertices[t].skinR1,
                        n.type = 1
                }
                return n.edgeRatio = e.vertices[t].edgeRatio,
                    n
            }
                , i = n.metadata;
            i.vertexCount = e.metadata.vertexCount,
                n.vertices = [];
            for (var r = 0; r < i.vertexCount; r++)
                n.vertices.push(t(r));
            for (var a = 0, o = 0, s = 0, l = 0, c = 0; c < n.vertices.length; c++) {
                var u = n.vertices[c].position;
                u[0] > a && (a = u[0]),
                u[0] < o && (o = u[0]),
                u[1] > s && (s = u[1]),
                u[1] < l && (l = u[1])
            }
            var h = s - l
                , d = a - o
                , p = [];
            p.width = d,
                p.height = h,
                n.modelSize = p
        }(),
        function () {
            var t = function (t) {
                var n = {};
                return n.indices = e.faces[t].indices,
                    n
            }
                , i = n.metadata;
            i.faceCount = e.metadata.faceCount,
                n.faces = [];
            for (var r = 0; r < i.faceCount; r++)
                n.faces.push(t(r))
        }(),
        function () {
            var t = function (t) {
                return e.textures[t]
            }
                , i = n.metadata;
            i.textureCount = e.metadata.textureCount,
                n.textures = [];
            for (var r = 0; r < i.textureCount; r++)
                n.textures.push(t(r))
        }(),
        function () {
            var t = function (t) {
                var n = {};
                if (n.name = e.materials[t].name,
                    n.englishName = e.materials[t].englishName,
                    n.diffuse = e.materials[t].diffuse,
                    n.specular = e.materials[t].specular,
                    n.shininess = e.materials[t].shininess,
                    n.ambient = e.materials[t].ambient,
                    n.flag = e.materials[t].flag,
                    n.edgeColor = e.materials[t].edgeColor,
                    n.edgeSize = e.materials[t].edgeSize,
                    n.textureIndex = e.materials[t].textureIndex,
                    n.envTextureIndex = e.materials[t].envTextureIndex,
                    n.envFlag = e.materials[t].envFlag,
                    n.toonFlag = e.materials[t].toonFlag,
                0 === n.toonFlag)
                    n.toonIndex = e.materials[t].toonIndex;
                else {
                    if (1 !== n.toonFlag)
                        throw "unknown toon flag " + n.toonFlag + " exception.";
                    n.toonIndex = e.materials[t].toonIndex
                }
                return n.comment = e.materials[t].comment,
                    n.faceCount = e.materials[t].faceCount,
                    n
            }
                , i = n.metadata;
            i.materialCount = e.metadata.materialCount,
                n.materials = [];
            for (var r = 0; r < i.materialCount; r++)
                n.materials.push(t(r))
        }(),
        function () {
            var t = function (t) {
                var n = {};
                if (n.name = e.bones[t].name,
                    n.englishName = e.bones[t].englishName,
                    n.position = e.bones[t].position,
                    n.parentIndex = e.bones[t].parentIndex,
                    n.transformationClass = e.bones[t].transformationClass,
                    n.flag = e.bones[t].flag,
                    1 & n.flag ? n.connectIndex = e.bones[t].connectIndex : n.offsetPosition = e.bones[t].offsetPosition,
                256 & n.flag || 512 & n.flag) {
                    var i = {};
                    i.isLocal = 0 != (128 & n.flag),
                        i.affectRotation = 0 != (256 & n.flag),
                        i.affectPosition = 0 != (512 & n.flag),
                        i.parentIndex = e.bones[t].grant.parentIndex,
                        i.ratio = e.bones[t].grant.ratio,
                        n.grant = i
                }
                if (1024 & n.flag && (n.fixAxis = e.bones[t].fixAxis),
                2048 & n.flag && (n.localXVector = e.bones[t].localXVector,
                    n.localZVector = e.bones[t].localZVector),
                8192 & n.flag && (n.key = e.bones[t].key),
                32 & n.flag) {
                    var r = {};
                    r.effector = e.bones[t].ik.effector,
                        r.target = null,
                        r.iteration = e.bones[t].ik.iteration,
                        r.maxAngle = e.bones[t].ik.maxAngle,
                        r.linkCount = e.bones[t].ik.linkCount,
                        r.links = [];
                    for (var a = 0; a < r.linkCount; a++) {
                        var o = {};
                        o.index = e.bones[t].ik.links[a].index,
                            o.angleLimitation = e.bones[t].ik.links[a].angleLimitation,
                        1 === o.angleLimitation && (o.lowerLimitationAngle = e.bones[t].ik.links[a].lowerLimitationAngle,
                            o.upperLimitationAngle = e.bones[t].ik.links[a].upperLimitationAngle),
                            r.links.push(o)
                    }
                    n.ik = r
                }
                return n
            }
                , i = n.metadata;
            i.boneCount = e.metadata.boneCount,
                n.bones = [];
            for (var r = 0; r < i.boneCount; r++)
                n.bones.push(t(r))
        }(),
        function () {
            var t = function (t) {
                var n = {};
                n.name = e.morphs[t].name,
                    n.englishName = e.morphs[t].englishName,
                    n.panel = e.morphs[t].panel,
                    n.type = e.morphs[t].type,
                    n.elementCount = e.morphs[t].elementCount,
                    n.elements = [];
                for (var i = 0; i < n.elementCount; i++)
                    if (0 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.ratio = e.morphs[t].elements[i].ratio,
                            n.elements.push(r);
                    else if (1 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.position = e.morphs[t].elements[i].position,
                            n.elements.push(r);
                    else if (2 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.position = e.morphs[t].elements[i].position,
                            r.rotation = e.morphs[t].elements[i].rotation,
                            n.elements.push(r);
                    else if (3 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.uv = e.morphs[t].elements[i].uv,
                            n.elements.push(r);
                    else if (4 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.uv = e.morphs[t].elements[i].uv,
                            n.elements.push(r);
                    else if (5 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.uv = e.morphs[t].elements[i].uv,
                            n.elements.push(r);
                    else if (6 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.uv = e.morphs[t].elements[i].uv,
                            n.elements.push(r);
                    else if (7 === n.type)
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.uv = e.morphs[t].elements[i].uv,
                            n.elements.push(r);
                    else if (8 === n.type) {
                        var r;
                        (r = {}).index = e.morphs[t].elements[i].index,
                            r.type = e.morphs[t].elements[i].type,
                            r.diffuse = e.morphs[t].elements[i].diffuse,
                            r.specular = e.morphs[t].elements[i].specular,
                            r.shininess = e.morphs[t].elements[i].shininess,
                            r.ambient = e.morphs[t].elements[i].ambient,
                            r.edgeColor = e.morphs[t].elements[i].edgeColor,
                            r.edgeSize = e.morphs[t].elements[i].edgeSize,
                            r.textureColor = e.morphs[t].elements[i].textureColor,
                            r.sphereTextureColor = e.morphs[t].elements[i].sphereTextureColor,
                            r.toonColor = e.morphs[t].elements[i].toonColor,
                            n.elements.push(r)
                    }
                return n
            }
                , i = n.metadata;
            i.morphCount = e.metadata.morphCount,
                n.morphs = [];
            for (var r = 0; r < i.morphCount; r++)
                n.morphs.push(t(r))
        }(),
        function () {
            var t = function (t) {
                var n = {};
                n.name = e.frames[t].name,
                    n.englishName = e.frames[t].englishName,
                    n.type = e.frames[t].type,
                    n.elementCount = e.frames[t].elementCount,
                    n.elements = [];
                for (var i = 0; i < n.elementCount; i++) {
                    var r = {};
                    r.target = e.frames[t].elements[i].target,
                        r.index = e.frames[t].elements[i].index,
                        n.elements.push(r)
                }
                return n
            }
                , i = n.metadata;
            i.frameCount = e.metadata.frameCount,
                n.frames = [];
            for (var r = 0; r < i.frameCount; r++)
                n.frames.push(t(r))
        }(),
        function () {
            var t = function (t) {
                var n = {};
                return n.name = e.rigidBodies[t].name,
                    n.englishName = e.rigidBodies[t].englishName,
                    n.boneIndex = e.rigidBodies[t].boneIndex,
                n.boneIndex < -1 && (n.boneIndex = -1),
                    n.groupIndex = e.rigidBodies[t].groupIndex,
                    n.groupTarget = e.rigidBodies[t].groupTarget,
                    n.shapeType = e.rigidBodies[t].shapeType,
                    n.width = e.rigidBodies[t].width,
                    n.height = e.rigidBodies[t].height,
                    n.depth = e.rigidBodies[t].depth,
                    n.position = e.rigidBodies[t].position,
                    n.rotation = e.rigidBodies[t].rotation,
                    n.weight = e.rigidBodies[t].weight,
                    n.positionDamping = e.rigidBodies[t].positionDamping,
                    n.rotationDamping = e.rigidBodies[t].rotationDamping,
                    n.restitution = e.rigidBodies[t].restitution,
                    n.friction = e.rigidBodies[t].friction,
                    n.type = e.rigidBodies[t].type,
                    n
            }
                , i = n.metadata;
            i.rigidBodyCount = e.metadata.rigidBodyCount,
                n.rigidBodies = [];
            for (var r = 0; r < i.rigidBodyCount; r++)
                n.rigidBodies.push(t(r))
        }(),
        function () {
            var t = function (t) {
                var n = {};
                return n.name = e.constraints[t].name,
                    n.englishName = e.constraints[t].englishName,
                    n.type = e.constraints[t].type,
                    n.rigidBodyIndex1 = e.constraints[t].rigidBodyIndex1,
                    n.rigidBodyIndex2 = e.constraints[t].rigidBodyIndex2,
                    n.position = e.constraints[t].position,
                    n.rotation = e.constraints[t].rotation,
                    n.translationLimitation1 = e.constraints[t].translationLimitation1,
                    n.translationLimitation2 = e.constraints[t].translationLimitation2,
                    n.rotationLimitation1 = e.constraints[t].rotationLimitation1,
                    n.rotationLimitation2 = e.constraints[t].rotationLimitation2,
                    n.springPosition = e.constraints[t].springPosition,
                    n.springRotation = e.constraints[t].springRotation,
                    n
            }
                , i = n.metadata;
            i.constraintCount = e.metadata.constraintCount,
                n.constraints = [];
            for (var r = 0; r < i.constraintCount; r++)
                n.constraints.push(t(r))
        }(),
    !0 === t && leftToRightModel(n),
        console.timeEnd("parse"),
        n
}

const main = function (name, key) {
    console.log(name)
    console.log(key)
    const data = fs.readFileSync(name)
    const buf = decrypt(data, key);
    const ext = zlib.unzipSync(buf);
    const pmx = parsePmx(JSON.parse(ext), true);
    return JSON.stringify(pmx);
}