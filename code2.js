gdjs.cenario_323Code = {};
gdjs.cenario_323Code.localVariables = [];
gdjs.cenario_323Code.GDNewSprite2Objects1= [];
gdjs.cenario_323Code.GDNewSprite2Objects2= [];
gdjs.cenario_323Code.GDNewTileMapObjects1= [];
gdjs.cenario_323Code.GDNewTileMapObjects2= [];
gdjs.cenario_323Code.GDNewSprite3Objects1= [];
gdjs.cenario_323Code.GDNewSprite3Objects2= [];
gdjs.cenario_323Code.GDNewSprite5Objects1= [];
gdjs.cenario_323Code.GDNewSprite5Objects2= [];
gdjs.cenario_323Code.GDNewTileMap2Objects1= [];
gdjs.cenario_323Code.GDNewTileMap2Objects2= [];
gdjs.cenario_323Code.GDNewTileMap3Objects1= [];
gdjs.cenario_323Code.GDNewTileMap3Objects2= [];
gdjs.cenario_323Code.GDNewSpriteObjects1= [];
gdjs.cenario_323Code.GDNewSpriteObjects2= [];
gdjs.cenario_323Code.GDNewSprite4Objects1= [];
gdjs.cenario_323Code.GDNewSprite4Objects2= [];


gdjs.cenario_323Code.mapOfGDgdjs_9546cenario_9595323Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.cenario_323Code.GDNewSpriteObjects1});
gdjs.cenario_323Code.mapOfGDgdjs_9546cenario_9595323Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.cenario_323Code.GDNewSprite3Objects1});
gdjs.cenario_323Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_323Code.GDNewSpriteObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.cenario_323Code.GDNewSpriteObjects1.length !== 0 ? gdjs.cenario_323Code.GDNewSpriteObjects1[0] : null), true, "", 0);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.cenario_323Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.cenario_323Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.cenario_323Code.mapOfGDgdjs_9546cenario_9595323Code_9546GDNewSpriteObjects1Objects, gdjs.cenario_323Code.mapOfGDgdjs_9546cenario_9595323Code_9546GDNewSprite3Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fim", false);
}}

}


};

gdjs.cenario_323Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.cenario_323Code.GDNewSprite2Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite2Objects2.length = 0;
gdjs.cenario_323Code.GDNewTileMapObjects1.length = 0;
gdjs.cenario_323Code.GDNewTileMapObjects2.length = 0;
gdjs.cenario_323Code.GDNewSprite3Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite3Objects2.length = 0;
gdjs.cenario_323Code.GDNewSprite5Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite5Objects2.length = 0;
gdjs.cenario_323Code.GDNewTileMap2Objects1.length = 0;
gdjs.cenario_323Code.GDNewTileMap2Objects2.length = 0;
gdjs.cenario_323Code.GDNewTileMap3Objects1.length = 0;
gdjs.cenario_323Code.GDNewTileMap3Objects2.length = 0;
gdjs.cenario_323Code.GDNewSpriteObjects1.length = 0;
gdjs.cenario_323Code.GDNewSpriteObjects2.length = 0;
gdjs.cenario_323Code.GDNewSprite4Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite4Objects2.length = 0;

gdjs.cenario_323Code.eventsList0(runtimeScene);
gdjs.cenario_323Code.GDNewSprite2Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite2Objects2.length = 0;
gdjs.cenario_323Code.GDNewTileMapObjects1.length = 0;
gdjs.cenario_323Code.GDNewTileMapObjects2.length = 0;
gdjs.cenario_323Code.GDNewSprite3Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite3Objects2.length = 0;
gdjs.cenario_323Code.GDNewSprite5Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite5Objects2.length = 0;
gdjs.cenario_323Code.GDNewTileMap2Objects1.length = 0;
gdjs.cenario_323Code.GDNewTileMap2Objects2.length = 0;
gdjs.cenario_323Code.GDNewTileMap3Objects1.length = 0;
gdjs.cenario_323Code.GDNewTileMap3Objects2.length = 0;
gdjs.cenario_323Code.GDNewSpriteObjects1.length = 0;
gdjs.cenario_323Code.GDNewSpriteObjects2.length = 0;
gdjs.cenario_323Code.GDNewSprite4Objects1.length = 0;
gdjs.cenario_323Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['cenario_323Code'] = gdjs.cenario_323Code;
