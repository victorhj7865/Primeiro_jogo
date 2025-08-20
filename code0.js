gdjs.come_231oCode = {};
gdjs.come_231oCode.localVariables = [];
gdjs.come_231oCode.GDMOBObjects1= [];
gdjs.come_231oCode.GDMOBObjects2= [];
gdjs.come_231oCode.GDNewTileMapObjects1= [];
gdjs.come_231oCode.GDNewTileMapObjects2= [];
gdjs.come_231oCode.GDNewTileMap2Objects1= [];
gdjs.come_231oCode.GDNewTileMap2Objects2= [];
gdjs.come_231oCode.GDch_95227oObjects1= [];
gdjs.come_231oCode.GDch_95227oObjects2= [];
gdjs.come_231oCode.GDNewTileMap4Objects1= [];
gdjs.come_231oCode.GDNewTileMap4Objects2= [];
gdjs.come_231oCode.GDNewTileMap5Objects1= [];
gdjs.come_231oCode.GDNewTileMap5Objects2= [];
gdjs.come_231oCode.GDcavaleirosObjects1= [];
gdjs.come_231oCode.GDcavaleirosObjects2= [];
gdjs.come_231oCode.GDpanoObjects1= [];
gdjs.come_231oCode.GDpanoObjects2= [];
gdjs.come_231oCode.GDNewSprite2Objects1= [];
gdjs.come_231oCode.GDNewSprite2Objects2= [];
gdjs.come_231oCode.GDNewSprite3Objects1= [];
gdjs.come_231oCode.GDNewSprite3Objects2= [];
gdjs.come_231oCode.GDPontos3Objects1= [];
gdjs.come_231oCode.GDPontos3Objects2= [];
gdjs.come_231oCode.GDNewSprite5Objects1= [];
gdjs.come_231oCode.GDNewSprite5Objects2= [];
gdjs.come_231oCode.GDNewSpriteObjects1= [];
gdjs.come_231oCode.GDNewSpriteObjects2= [];
gdjs.come_231oCode.GDNewSprite4Objects1= [];
gdjs.come_231oCode.GDNewSprite4Objects2= [];


gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.come_231oCode.GDNewSpriteObjects1});
gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.come_231oCode.GDNewSprite3Objects1});
gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.come_231oCode.GDNewSpriteObjects1});
gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.come_231oCode.GDNewSprite2Objects1});
gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.come_231oCode.GDNewSprite5Objects1});
gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.come_231oCode.GDNewSpriteObjects1});
gdjs.come_231oCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.come_231oCode.GDNewSpriteObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.come_231oCode.GDNewSpriteObjects1.length !== 0 ? gdjs.come_231oCode.GDNewSpriteObjects1[0] : null), true, "", 0);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.come_231oCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.come_231oCode.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSpriteObjects1Objects, gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSprite3Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "cenario 2", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.come_231oCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.come_231oCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSpriteObjects1Objects, gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.come_231oCode.GDNewSprite2Objects1 */
gdjs.copyArray(runtimeScene.getObjects("Pontos3"), gdjs.come_231oCode.GDPontos3Objects1);
{for(var i = 0, len = gdjs.come_231oCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.come_231oCode.GDNewSprite2Objects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.come_231oCode.GDPontos3Objects1.length ;i < len;++i) {
    gdjs.come_231oCode.GDPontos3Objects1[i].getBehavior("Text").setText("Pontos:" + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.come_231oCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.come_231oCode.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSprite5Objects1Objects, gdjs.come_231oCode.mapOfGDgdjs_9546come_9595231oCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readStringFromJSONFile("pegue minhas armas pls", "pegue minhas armas pls", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1));
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.come_231oCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.come_231oCode.GDMOBObjects1.length = 0;
gdjs.come_231oCode.GDMOBObjects2.length = 0;
gdjs.come_231oCode.GDNewTileMapObjects1.length = 0;
gdjs.come_231oCode.GDNewTileMapObjects2.length = 0;
gdjs.come_231oCode.GDNewTileMap2Objects1.length = 0;
gdjs.come_231oCode.GDNewTileMap2Objects2.length = 0;
gdjs.come_231oCode.GDch_95227oObjects1.length = 0;
gdjs.come_231oCode.GDch_95227oObjects2.length = 0;
gdjs.come_231oCode.GDNewTileMap4Objects1.length = 0;
gdjs.come_231oCode.GDNewTileMap4Objects2.length = 0;
gdjs.come_231oCode.GDNewTileMap5Objects1.length = 0;
gdjs.come_231oCode.GDNewTileMap5Objects2.length = 0;
gdjs.come_231oCode.GDcavaleirosObjects1.length = 0;
gdjs.come_231oCode.GDcavaleirosObjects2.length = 0;
gdjs.come_231oCode.GDpanoObjects1.length = 0;
gdjs.come_231oCode.GDpanoObjects2.length = 0;
gdjs.come_231oCode.GDNewSprite2Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite2Objects2.length = 0;
gdjs.come_231oCode.GDNewSprite3Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite3Objects2.length = 0;
gdjs.come_231oCode.GDPontos3Objects1.length = 0;
gdjs.come_231oCode.GDPontos3Objects2.length = 0;
gdjs.come_231oCode.GDNewSprite5Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite5Objects2.length = 0;
gdjs.come_231oCode.GDNewSpriteObjects1.length = 0;
gdjs.come_231oCode.GDNewSpriteObjects2.length = 0;
gdjs.come_231oCode.GDNewSprite4Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite4Objects2.length = 0;

gdjs.come_231oCode.eventsList0(runtimeScene);
gdjs.come_231oCode.GDMOBObjects1.length = 0;
gdjs.come_231oCode.GDMOBObjects2.length = 0;
gdjs.come_231oCode.GDNewTileMapObjects1.length = 0;
gdjs.come_231oCode.GDNewTileMapObjects2.length = 0;
gdjs.come_231oCode.GDNewTileMap2Objects1.length = 0;
gdjs.come_231oCode.GDNewTileMap2Objects2.length = 0;
gdjs.come_231oCode.GDch_95227oObjects1.length = 0;
gdjs.come_231oCode.GDch_95227oObjects2.length = 0;
gdjs.come_231oCode.GDNewTileMap4Objects1.length = 0;
gdjs.come_231oCode.GDNewTileMap4Objects2.length = 0;
gdjs.come_231oCode.GDNewTileMap5Objects1.length = 0;
gdjs.come_231oCode.GDNewTileMap5Objects2.length = 0;
gdjs.come_231oCode.GDcavaleirosObjects1.length = 0;
gdjs.come_231oCode.GDcavaleirosObjects2.length = 0;
gdjs.come_231oCode.GDpanoObjects1.length = 0;
gdjs.come_231oCode.GDpanoObjects2.length = 0;
gdjs.come_231oCode.GDNewSprite2Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite2Objects2.length = 0;
gdjs.come_231oCode.GDNewSprite3Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite3Objects2.length = 0;
gdjs.come_231oCode.GDPontos3Objects1.length = 0;
gdjs.come_231oCode.GDPontos3Objects2.length = 0;
gdjs.come_231oCode.GDNewSprite5Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite5Objects2.length = 0;
gdjs.come_231oCode.GDNewSpriteObjects1.length = 0;
gdjs.come_231oCode.GDNewSpriteObjects2.length = 0;
gdjs.come_231oCode.GDNewSprite4Objects1.length = 0;
gdjs.come_231oCode.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['come_231oCode'] = gdjs.come_231oCode;
