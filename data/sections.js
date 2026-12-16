/* Розділи курсу. Щоб додати новий розділ: додай об'єкт сюди (active:true),
   створи файли data/<id>/tN.js з TOPICS.push({...}) і підключи їх у index.html. */
var SECTIONS = [
  {id:'osteo',  name:{uk:'Остеологія',en:'Osteology',de:'Osteologie'},   lat:'Osteologia',  color:'y', em:'🦴', active:true},
  {id:'arthro', name:{uk:'Артрологія',en:'Arthrology',de:'Arthrologie'}, lat:'Arthrologia', color:'b', em:'🦵', active:false},
  {id:'myo',    name:{uk:'Міологія',en:'Myology',de:'Myologie'},         lat:'Myologia',    color:'p', em:'💪', active:false},
  {id:'splanch',name:{uk:'Спланхнологія',en:'Splanchnology',de:'Splanchnologie'}, lat:'Splanchnologia', color:'o', em:'🫁', active:false}
];
var TOPICS = [];
/* Слайди з матеріалів: img('skull',3,4,'Лобова кістка') -> список сторінок */
function slides(deck, from, to, cap){
  var a=[]; for(var i=from;i<=to;i++){ var n=(i<10?'0':'')+i; a.push({src:deck+'-'+n+'.jpg', cap:cap}); } return a;
}
