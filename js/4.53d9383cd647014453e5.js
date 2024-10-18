webpackJsonp([4], {
    "EVY/": function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        });
        var i = n("UB+v")
          , o = n("ARaa")
          , s = (n("JuCW"),
        n("kI4j"))
          , a = (n("DZgR"),
        n("QycS"))
          , r = n("nCnl")
          , l = (n("I3kS"),
        n("92L/"),
        n("RP9q"),
        n("Y9E+"),
        n("TUVC"),
        n("OFJa"),
        n("Sya/"))
          , c = (n("jESQ"),
        n("8raf"))
          , h = (n("aNVL"),
        n("ooko"),
        n("Ppld"))
          , d = n("aWrm")
          , u = (n("O/6y"),
        n("oH6h"))
          , m = n("2CR7")
          , p = (n("X+n1"),
        n("xXbT"),
        n("H99N"))
          , g = {
            name: "modelDetails",
            data: function() {
                return {
                    isShowStarBt: !0,
                    backgroundImage: "",
                    loading: !1,
                    loadProcess: "0%",
                    showTip: !1,
                    container: null,
                    camera: null,
                    scene: null,
                    renderer: null,
                    renderLoopTimes: 0,
                    mmdAniHelper: null,
                    clock: null,
                    helper: null,
                    animID: null,
                    work_uuid: "",
                    api_url: "",
                    showController: !1,
                    sceneInfos: null,
                    pbScene: null,
                    pbBackground: null,
                    pbBloom: null,
                    pbEditor: null,
                    sceneUI: null,
                    pbxMesh: null,
                    skeletonHelper: null,
                    sceneDoHelper: null,
                    orbitControls: null,
                    isCreateMode: !1,
                    pmxModelController: null,
                    PBEvents: null,
                    jsonObject: null,
                    ajaxRequest: null,
                    meshPhysics: [],
                    animationFactor: {
                        startRstPhy: !1,
                        startFrameCount: 0
                    }
                }
            },
            components: {},
            methods: {
                initFront: function() {
                    var e = document.querySelector("#container");
                    this.sceneInfos = new l.a,
                    this.renderer = new o._53({
                        canvas: e,
                        antialias: !0,
                        alpha: !0
                    }),
                    this.renderer.setPixelRatio(window.devicePixelRatio),
                    this.renderer.shadowMap.enabled = !0,
                    this.renderer.shadowMap.type = o._11,
                    this.mmdAniHelper = new a.a({
                        afterglow: 2,
                        resetPhysicsOnLoop: !0
                    }),
                    this.sceneDoHelper = new u.b,
                    this.ajaxRequest = new p.a;
                    var t = this.ajaxRequest.getInitParams(this.work_uuid);
                    console.log(t);
                    this.jsonObject = t.work_model_file_json,
                    this.backgroundImage = t.cover,
                    this.initSceneDO({
                        isCreate: this.isCreateMode,
                        environmentName: "sunlight",
                        jsonObject: this.jsonObject
                    }),
                    this.sceneDoHelper.sceneDO;
                    var n = {
                        deInitLoadding: this.deInitLoadding,
                        loaddingProcess: this.loaddingProcess
                    };
                    console.log("sceneDoHelper is " + this.sceneDoHelper);
                    var i = new h.a(this.sceneDoHelper.sceneDO,this.renderer,e,this.pbEditor,this.mmdAniHelper,n,!1)
                      , s = new d.a(i,this.sceneDoHelper.sceneDO,this.PBEvents,this.pbEditor);
                    this.sceneInfos.sceneInfoList.push(s),
                    this.initCurrentSceneInfo(this.sceneInfos.sceneInfoList[0]),
                    this.pmxModelController = new m.a(this.sceneInfos,this.sceneDoHelper);
                    for (var r = this.jsonObject.pmxModels, c = 0; c < r.length; c++) {
                        var g = r[c];
                        this.pmxModelController.addPmxModel(g.name, g.uuid, !1)
                    }
                },
                init: function() {
                    this.camera = this.pbScene.camera,
                    this.initCameraControls(),
                    this.initLoadding(),
                    0 == this.sceneInfos.currentSceneInfo.params.pmxModels.length && (this.deInitLoadding(),
                    this.showTip = !0),
                    this.clock = new o.q,
                    this.animate()
                },
                initLoadding: function() {
                    console.time("load model time elapsed"),
                    this.loading = !0;
                },
                deInitLoadding: function() {
                    console.timeEnd("load model time elapsed"),
                    this.loading = !1;
                    
                    console.log(this.scene);
                    
                },
                loaddingProcess: function(e, t) {
                    0 == e ? this.loaddingProcess = parseInt(0) + "%" : this.loadProcess = parseInt(100 * t / e) + "%"
                },
                setImageCover: function(e) {
                    this.backgroundImage = e
                },
                resetCamera: function() {
                    this.orbitControls.reset()
                },
                initSceneDO: function(e) {
                    var t = null;
                    return !1 === e.isCreate ? e.jsonObject ? t = this.sceneDoHelper.initFromJson(e.jsonObject) : console.log("Json object error!") : t = this.sceneDoHelper.init(e.environmentName),
                    t
                },
                initCurrentSceneInfo: function(e) {
                    this.sceneInfos.currentSceneInfo = e,
                    this.pbScene = this.sceneInfos.currentSceneInfo.pbScene,
                    this.scene = this.pbScene.scene
                },
                initCameraControls: function() {
                    this.orbitControls && (this.orbitControls.dispose(),
                    this.orbitControls = void 0),
                    this.orbitControls = new s.a(this.camera,this.renderer.domElement,new o._50(c.a.CameraTarget.x,c.a.CameraTarget.y,c.a.CameraTarget.z),!0),
                    this.orbitControls.enableZoom = !0,
                    this.orbitControls.enablePan = !0,
                    this.orbitControls.minDistance = 10
                },
                initScene: function() {
                    this.clearData(),
                    this.initFront()
                },
                showStarBt: function() {
                    this.isShowStarBt = !0
                },
                clickedStart: function() {
                    this.isShowStarBt = !1;
                    this.sceneInfos.currentSceneInfo.pbScene.initialize(this.sceneInfos.currentSceneInfo.params, !1, !1, !1, this.work_uuid, !1, !1),
                    this.init()
                },
                showMenu: function() {
                    this.showController = !0
                },
                hideMenu: function() {
                    this.showController = !1
                },
                animate: function() {
                    this.animID = requestAnimationFrame(this.animate),
                    this.render()
                },
                resizeRendererToDisplaySize: function(e) {
                    if (null === document.getElementById("container") || void 0 === document.getElementById("container"))
                        return !1;
                    var t = e.domElement
                      , n = document.getElementById("container").clientWidth
                      , i = document.getElementById("container").clientHeight
                      , o = t.width !== n || t.height !== i;
                    return o && this.renderer.setSize(n, i, !1),
                    o
                },
                render: function() {
                    var e = this.clock.getDelta();
                    if (this.mmdAniHelper.update(e),
                    this.resizeRendererToDisplaySize(this.renderer)) {
                        var t = this.renderer.domElement;
                        this.camera.aspect = t.width / t.height,
                        this.camera.updateProjectionMatrix()
                    }
                    this.renderer.render(this.scene, this.camera),
                    this.orbitControls.update(),
                    r.a.update()
                },
                clearData: function() {
                    this.camera = null,
                    this.showController = !1,
                    null !== this.scene && void 0 !== this.scene && this.scene.dispose(),
                    this.loadProcess = "0%",
                    o.m.clear()
                }
            },
            created: function() {
                console.log("detail html created, pbEvent", this.PBEvents),
                this.isShowStarBt = !0;
                var e = c.a.getQueryVariable();
                this.work_uuid = void 0 != e.work_uuid ? e.work_uuid : "",
                this.api_url = void 0 != e.Api_url ? e.Api_url : 0,
                1 == this.api_url ? i.a.set_deatil_api_url("https://api.aplaybox.com/") : i.a.set_deatil_api_url("https://apidev.aplaybox.com/")
            },
            mounted: function() {
                console.log("detail html mounted work uuid:"),
                "" !== this.work_uuid && this.initScene(),
                this.showStarBt()
            },
            beforeDestroy: function() {
                console.log("detail html beforeDestroy"),
                window.cancelAnimationFrame(this.animID),
                this.clearData()
            },
            deactivated: function() {
                console.log("detail html deactivated"),
                window.cancelAnimationFrame(this.animID),
                this.clearData()
            },
            activated: function() {
                console.log("detail html activated")
            }
        }
          , w = {
            render: function() {
                var e = this
                  , t = e.$createElement
                  , n = e._self._c || t;
                return n("div", {
                    staticStyle: {
                        width: "100%",
                        height: "100%"
                    }
                }, [n("div", {
                    staticStyle: {
                        position: "relative",
                        height: "100%",
                        width: "100%",
                        overflow: "hidden"
                    }
                }, [n("canvas", {
                    staticStyle: {
                        height: "100%",
                        width: "100%"
                    },
                    attrs: {
                        id: "container"
                    }
                }), e._v(" "), n("section", {
                    directives: [{
                        name: "show",
                        rawName: "v-show",
                        value: 1 == e.loading,
                        expression: "loading == true"
                    }, {
                        name: "loading",
                        rawName: "v-loading",
                        value: e.loading,
                        expression: "loading"
                    }],
                    staticClass: "p_three_canvas",
                    staticStyle: {
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        top: "0"
                    },
                    attrs: {
                        "element-loading-text": e.loadProcess
                    }
                }, [n("p", {
                    directives: [{
                        name: "show",
                        rawName: "v-show",
                        value: 1 == e.loading,
                        expression: "loading == true"
                    }],
                    staticClass: "p_font_msm p_font_color_main",
                    staticStyle: {
                        top: "calc(50% + 36px)",
                        position: "absolute",
                        width: "100%",
                        "text-align": "center"
                    }
                }, [e._v("加载中")])]), e._v(" "), n("section", {
                    directives: [{
                        name: "show",
                        rawName: "v-show",
                        value: 1 == e.isShowStarBt,
                        expression: "isShowStarBt == true"
                    }],
                    staticClass: "p_three_canvas",
                    staticStyle: {
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        top: "0",
                        "background-color": "#e5e5e5",
                        display: "flex",
                        "justify-content": "center"
                    }
                }, [n("div", {
                    staticClass: "playerBox"
                }, [n("img", {
                    staticClass: "bg_color",
                    attrs: {
                        src: e.backgroundImage
                    }
                })]), e._v(" "), n("div", {
                    staticClass: "hoverBox"
                }), e._v(" "), n("i", {
                    staticClass: "p_font_color_gray1 hover_mouse  iconfont icon-ziyuan",
                    staticStyle: {
                        "font-size": "50px",
                        position: "absolute",
                        top: "calc(50% - 25px)"
                    },
                    on: {
                        click: function(t) {
                            return t.stopPropagation(),
                            e.clickedStart(t)
                        }
                    }
                })]), e._v(" "), n("p", {
                    directives: [{
                        name: "show",
                        rawName: "v-show",
                        value: 1 == e.showTip,
                        expression: "showTip == true"
                    }],
                    staticClass: "p_font_msm p_font_color_gray1",
                    staticStyle: {
                        top: "calc(50%)",
                        position: "absolute",
                        width: "100%",
                        "text-align": "center"
                    }
                }, [e._v("不支持模型预览")])])])
            },
            staticRenderFns: []
        }
          , f = n("VU/8")(g, w, !1, null, null, null);
        t.default = f.exports
    }
});
