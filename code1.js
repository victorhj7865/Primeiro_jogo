gdjs.cenario_322Code = {};
gdjs.cenario_322Code.localVariables = [];
gdjs.cenario_322Code.GDNewTiledSpriteObjects1= [];
gdjs.cenario_322Code.GDNewTiledSpriteObjects2= [];
gdjs.cenario_322Code.GDNewTileMapObjects1= [];
gdjs.cenario_322Code.GDNewTileMapObjects2= [];
gdjs.cenario_322Code.GDNewTileMap2Objects1= [];
gdjs.cenario_322Code.GDNewTileMap2Objects2= [];
gdjs.cenario_322Code.GDNewTileMap3Objects1= [];
gdjs.cenario_322Code.GDNewTileMap3Objects2= [];
gdjs.cenario_322Code.GDNewSprite2Objects1= [];
gdjs.cenario_322Code.GDNewSprite2Objects2= [];
gdjs.cenario_322Code.GDNewSprite3Objects1= [];
gdjs.cenario_322Code.GDNewSprite3Objects2= [];
gdjs.cenario_322Code.GDNewSprite5Objects1= [];
gdjs.cenario_322Code.GDNewSprite5Objects2= [];
gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects1= [];
gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects2= [];
gdjs.cenario_322Code.GDNewSpriteObjects1= [];
gdjs.cenario_322Code.GDNewSpriteObjects2= [];
gdjs.cenario_322Code.GDNewSprite4Objects1= [];
gdjs.cenario_322Code.GDNewSprite4Objects2= [];


gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.cenario_322Code.GDNewSpriteObjects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.cenario_322Code.GDNewSprite3Objects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.cenario_322Code.GDNewSpriteObjects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.cenario_322Code.GDNewSprite2Objects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.cenario_322Code.GDNewSprite4Objects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.cenario_322Code.GDNewSpriteObjects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.cenario_322Code.GDNewSprite5Objects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.cenario_322Code.GDNewSpriteObjects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.cenario_322Code.GDNewSpriteObjects1});
gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDlinha_95959595da_95959595morteObjects1Objects = Hashtable.newFrom({"linha_da_morte": gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects1});
gdjs.cenario_322Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.cenario_322Code.GDNewSpriteObjects1.length !== 0 ? gdjs.cenario_322Code.GDNewSpriteObjects1[0] : null), true, "", 0);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.cenario_322Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects, gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite3Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "cenario 3", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.cenario_322Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects, gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.cenario_322Code.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.cenario_322Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.cenario_322Code.GDNewSprite2Objects1[i].deleteFromScene(runtimeScene);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.cenario_322Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs.cenario_322Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.cenario_322Code.GDNewSprite4Objects1[i].addForceTowardObject((gdjs.cenario_322Code.GDNewSpriteObjects1.length !== 0 ? gdjs.cenario_322Code.GDNewSpriteObjects1[0] : null), 30, 0);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.cenario_322Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite4Objects1Objects, gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.cenario_322Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs.cenario_322Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.cenario_322Code.GDNewSpriteObjects1[i].deleteFromScene(runtimeScene);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.cenario_322Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs.cenario_322Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.cenario_322Code.GDNewSprite5Objects1[i].addForceTowardObject((gdjs.cenario_322Code.GDNewSpriteObjects1.length !== 0 ? gdjs.cenario_322Code.GDNewSpriteObjects1[0] : null), 200, 0);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.cenario_322Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSprite5Objects1Objects, gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.cenario_322Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs.cenario_322Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.cenario_322Code.GDNewSpriteObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game over", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("linha_da_morte"), gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDNewSpriteObjects1Objects, gdjs.cenario_322Code.mapOfGDgdjs_9546cenario_9595322Code_9546GDlinha_95959595da_95959595morteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game over", false);
}}

}


};

gdjs.cenario_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.cenario_322Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.cenario_322Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.cenario_322Code.GDNewTileMapObjects1.length = 0;
gdjs.cenario_322Code.GDNewTileMapObjects2.length = 0;
gdjs.cenario_322Code.GDNewTileMap2Objects1.length = 0;
gdjs.cenario_322Code.GDNewTileMap2Objects2.length = 0;
gdjs.cenario_322Code.GDNewTileMap3Objects1.length = 0;
gdjs.cenario_322Code.GDNewTileMap3Objects2.length = 0;
gdjs.cenario_322Code.GDNewSprite2Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite2Objects2.length = 0;
gdjs.cenario_322Code.GDNewSprite3Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite3Objects2.length = 0;
gdjs.cenario_322Code.GDNewSprite5Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite5Objects2.length = 0;
gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects1.length = 0;
gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects2.length = 0;
gdjs.cenario_322Code.GDNewSpriteObjects1.length = 0;
gdjs.cenario_322Code.GDNewSpriteObjects2.length = 0;
gdjs.cenario_322Code.GDNewSprite4Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite4Objects2.length = 0;

gdjs.cenario_322Code.eventsList0(runtimeScene);
gdjs.cenario_322Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.cenario_322Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.cenario_322Code.GDNewTileMapObjects1.length = 0;
gdjs.cenario_322Code.GDNewTileMapObjects2.length = 0;
gdjs.cenario_322Code.GDNewTileMap2Objects1.length = 0;
gdjs.cenario_322Code.GDNewTileMap2Objects2.length = 0;
gdjs.cenario_322Code.GDNewTileMap3Objects1.length = 0;
gdjs.cenario_322Code.GDNewTileMap3Objects2.length = 0;
gdjs.cenario_322Code.GDNewSprite2Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite2Objects2.length = 0;
gdjs.cenario_322Code.GDNewSprite3Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite3Objects2.length = 0;
gdjs.cenario_322Code.GDNewSprite5Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite5Objects2.length = 0;
gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects1.length = 0;
gdjs.cenario_322Code.GDlinha_9595da_9595morteObjects2.length = 0;
gdjs.cenario_322Code.GDNewSpriteObjects1.length = 0;
gdjs.cenario_322Code.GDNewSpriteObjects2.length = 0;
gdjs.cenario_322Code.GDNewSprite4Objects1.length = 0;
gdjs.cenario_322Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['cenario_322Code'] = gdjs.cenario_322Code;
