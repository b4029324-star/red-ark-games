/* Arcade 100 — engine kit. Every engine draws with plain Canvas 2D shapes and
   keeps one small state object, so a game costs a few hundred KB of heap. */
var ENGINES={};
var rnd=function(a,b){return a+Math.random()*(b-a)};
var ri=function(a,b){return Math.floor(rnd(a,b+1))};
var clamp=function(v,a,b){return v<a?a:v>b?b:v};
function ax(i){return (i.keys.has("ArrowRight")||i.keys.has("KeyD")?1:0)-(i.keys.has("ArrowLeft")||i.keys.has("KeyA")?1:0)}
function ay(i){return (i.keys.has("ArrowDown")||i.keys.has("KeyS")?1:0)-(i.keys.has("ArrowUp")||i.keys.has("KeyW")?1:0)}
function act(i){return i.keys.has("Space")||i.keys.has("ArrowUp")||i.keys.has("KeyW")}
function hit(i){return i.pressed.has("Space")||i.pressed.has("ArrowUp")||i.pressed.has("KeyW")||i.ptr.down}
function rrect(c,x,y,w,h,r){
  r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);
  c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
}
function bg(g,c){c.fillStyle=g.pal.bg;c.fillRect(0,0,g.w,g.h)}
function text(c,t,x,y,size,col,align){
  c.fillStyle=col||"#fff";c.font="700 "+(size||12)+"px ui-sans-serif,system-ui,sans-serif";
  c.textAlign=align||"left";c.textBaseline="middle";c.fillText(t,x,y);
}
function over(g,msg,won){g.over=true;g.won=!!won;g.msg=msg||""}

/* ---------------- 1. brick breaker ---------------- */
ENGINES.paddle={w:480,h:360,
  layout:function(g){
    var c=g.cfg,cols=c.cols||8,rows=c.rows||4,pad=18,gap=4;
    var bw=(g.w-pad*2-gap*(cols-1))/cols,bh=16,top=52;
    g.s.bricks=[];
    for(var r=0;r<rows;r++)for(var k=0;k<cols;k++){
      if(c.holes&&Math.random()<0.12)continue;
      g.s.bricks.push({x:pad+k*(bw+gap),y:top+r*(bh+gap),w:bw,h:bh,r:r,hp:c.armor&&r===0?2:1});
    }
    g.s.pw=c.pw||70; g.s.px=g.s.px||g.w/2;
  },
  reset:function(g){
    g.s.ball={x:g.w/2,y:g.h-70,vx:0,vy:0,stuck:true};
    g.s.speed=g.cfg.speed||250;
  },
  init:function(g){g.s={lives:g.cfg.lives||3};this.layout(g);this.reset(g)},
  update:function(g,dt,i){
    var s=g.s,b=s.ball,w=g.w,h=g.h;
    var target=s.px;
    if(i.ptr.inside) target=i.ptr.x;
    target+=ax(i)*420*dt;
    s.px=clamp(target,s.pw/2,w-s.pw/2);
    if(b.stuck){
      b.x=s.px;b.y=h-38;
      if(hit(i)){b.stuck=false;var a=rnd(-0.6,0.6);b.vx=Math.sin(a)*s.speed;b.vy=-Math.cos(a)*s.speed}
      return;
    }
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<8){b.x=8;b.vx=Math.abs(b.vx)}
    if(b.x>w-8){b.x=w-8;b.vx=-Math.abs(b.vx)}
    if(b.y<8){b.y=8;b.vy=Math.abs(b.vy)}
    if(b.y>h-30&&b.y<h-18&&Math.abs(b.x-s.px)<s.pw/2+6&&b.vy>0){
      b.vy=-Math.abs(b.vy);b.vx=((b.x-s.px)/(s.pw/2))*s.speed*0.7;
    }
    for(var k=s.bricks.length-1;k>=0;k--){
      var br=s.bricks[k];
      if(b.x>br.x-6&&b.x<br.x+br.w+6&&b.y>br.y-6&&b.y<br.y+br.h+6){
        br.hp--;g.score+=10;
        if(br.hp<=0)s.bricks.splice(k,1);
        b.vy=-b.vy;break;
      }
    }
    if(!s.bricks.length){
      g.level++;
      if(g.level>(g.cfg.levels||3)){over(g,"Every brick down.","win");return}
      g.score+=100;s.speed*=1.1;this.layout(g);this.reset(g);return;
    }
    if(b.y>h+12){
      s.lives--;
      if(s.lives<=0){over(g,"Out of balls.");return}
      this.reset(g);
    }
  },
  draw:function(g,c){
    bg(g,c);var s=g.s,p=g.pal;
    for(var k=0;k<s.bricks.length;k++){
      var b=s.bricks[k];
      c.fillStyle=[p.a,p.b,p.c,p.d][b.r%4];
      rrect(c,b.x,b.y,b.w,b.h,4);c.fill();
    }
    c.fillStyle=p.ink;rrect(c,s.px-s.pw/2,g.h-22,s.pw,10,5);c.fill();
    if(s.ball){c.fillStyle="#fff";c.beginPath();c.arc(s.ball.x,s.ball.y,6,0,7);c.fill()}
    for(var l=0;l<s.lives;l++){c.fillStyle=p.a;c.beginPath();c.arc(16+l*14,g.h-8,4,0,7);c.fill()}
  }
};

/* ---------------- 2. snake ---------------- */
ENGINES.snake={w:480,h:360,
  init:function(g){
    var c=g.cfg;s={};
    g.s={cols:c.cols||20,rows:c.rows||15,speed:c.speed||7,wrap:!!c.wrap,
      body:[{x:5,y:7}],dir:{x:1,y:0},queue:[],food:null,acc:0,obs:[]};
    if(c.obstacles){for(var k=0;k<c.obstacles;k++)g.s.obs.push({x:ri(2,g.s.cols-3),y:ri(2,g.s.rows-3)})}
    this.food(g);
  },
  food:function(g){
    var s=g.s,tries=0;
    do{s.food={x:ri(0,s.cols-1),y:ri(0,s.rows-1)};tries++}while(tries<80&&this.busy(g,s.food.x,s.food.y));
  },
  busy:function(g,x,y){
    var s=g.s;
    for(var k=0;k<s.body.length;k++)if(s.body[k].x===x&&s.body[k].y===y)return true;
    for(var j=0;j<s.obs.length;j++)if(s.obs[j].x===x&&s.obs[j].y===y)return true;
    return false;
  },
  update:function(g,dt,i){
    var s=g.s,c=g.cfg;
    var nx=ax(i),ny=ay(i);
    if(nx||ny){
      var last=s.queue.length?s.queue[s.queue.length-1]:s.dir;
      if(!(nx===-last.x&&ny===-last.y)&&!(nx===last.x&&ny===last.y)&&s.queue.length<3)
        s.queue.push({x:nx,y:ny});
    }
    s.acc+=dt*(s.speed+(g.cfg.ramp?Math.min(6,g.score/120):0));
    while(s.acc>=1){
      s.acc-=1;
      if(s.queue.length)s.dir=s.queue.shift();
      var head={x:s.body[0].x+s.dir.x,y:s.body[0].y+s.dir.y};
      if(s.wrap){head.x=(head.x+s.cols)%s.cols;head.y=(head.y+s.rows)%s.rows}
      else if(head.x<0||head.y<0||head.x>=s.cols||head.y>=s.rows){over(g,"Hit the wall.");return}
      for(var k=0;k<s.body.length-1;k++)if(s.body[k].x===head.x&&s.body[k].y===head.y){over(g,"Bit your own tail.");return}
      for(var j=0;j<s.obs.length;j++)if(s.obs[j].x===head.x&&s.obs[j].y===head.y){over(g,"Ran into a block.");return}
      s.body.unshift(head);
      if(head.x===s.food.x&&head.y===s.food.y){g.score+=10;this.food(g)}
      else s.body.pop();
    }
  },
  draw:function(g,c){
    bg(g,c);var s=g.s,p=g.pal;
    var cs=Math.min((g.w-16)/s.cols,(g.h-16)/s.rows),ox=(g.w-cs*s.cols)/2,oy=(g.h-cs*s.rows)/2;
    c.fillStyle="#1a1524";c.fillRect(ox,oy,cs*s.cols,cs*s.rows);
    c.fillStyle=p.c;
    for(var j=0;j<s.obs.length;j++){c.fillRect(ox+s.obs[j].x*cs+2,oy+s.obs[j].y*cs+2,cs-4,cs-4)}
    c.fillStyle=p.a;c.beginPath();c.arc(ox+s.food.x*cs+cs/2,oy+s.food.y*cs+cs/2,cs*0.3,0,7);c.fill();
    for(var k=s.body.length-1;k>=0;k--){
      var b=s.body[k];c.fillStyle=k?p.b:p.d;
      rrect(c,ox+b.x*cs+1.5,oy+b.y*cs+1.5,cs-3,cs-3,3);c.fill();
    }
  }
};

/* ---------------- 3. flappy ---------------- */
ENGINES.flap={w:480,h:360,
  init:function(g){g.s={y:g.h/2,vy:0,pipes:[],spawn:0.6,prev:false}},
  update:function(g,dt,i){
    var s=g.s,c=g.cfg,grav=c.gravity||900,imp=c.impulse||-320;
    var press=act(i)||i.ptr.down;
    if(press&&!s.prev)s.vy=imp;
    s.prev=press;
    s.vy+=grav*dt;s.y+=s.vy*dt;
    var speed=c.speed||150,gap=c.gap||110,bx=g.w*0.28;
    s.spawn-=dt;
    if(s.spawn<=0){s.spawn=(c.spacing||210)/speed;s.pipes.push({x:g.w+30,gy:rnd(50,g.h-70-gap),gap:gap,done:false})}
    for(var k=s.pipes.length-1;k>=0;k--){
      var p=s.pipes[k];p.x-=speed*dt;
      if(!p.done&&p.x+46<bx){p.done=true;g.score+=10}
      if(p.x<-60)s.pipes.splice(k,1);
    }
    if(s.y>g.h-10){over(g,"Dropped into the floor.");return}
    if(s.y<0){s.y=0;s.vy=0}
    for(var j=0;j<s.pipes.length;j++){
      var q=s.pipes[j];
      if(bx+9>q.x&&bx-9<q.x+46&&(s.y-9<q.gy||s.y+9>q.gy+q.gap)){over(g,"Clipped a pipe.");return}
    }
  },
  draw:function(g,c){
    var s=g.s,p=g.pal;c.fillStyle=p.bg;c.fillRect(0,0,g.w,g.h);
    c.fillStyle="#1d2a33";c.fillRect(0,g.h-6,g.w,6);
    for(var k=0;k<s.pipes.length;k++){
      var q=s.pipes[k];
      c.fillStyle=p.a;
      c.fillRect(q.x,0,46,q.gy);c.fillRect(q.x,q.gy+q.gap,46,g.h-q.gy-q.gap);
      c.fillStyle=p.c;c.fillRect(q.x-3,q.gy-14,52,14);c.fillRect(q.x-3,q.gy+q.gap,52,14);
    }
    c.fillStyle=p.d;c.beginPath();c.arc(g.w*0.28,s.y,10,0,7);c.fill();
    c.fillStyle="#0b0910";c.beginPath();c.arc(g.w*0.28+4,s.y-3,2,0,7);c.fill();
  }
};

/* ---------------- 4. runner ---------------- */
ENGINES.runner={w:480,h:360,
  init:function(g){g.s={y:0,vy:0,jumps:0,obs:[],coins:[],spawn:1,speed:g.cfg.speed||240,dist:0}},
  update:function(g,dt,i){
    var s=g.s,c=g.cfg,ground=g.h-46,grav=c.gravity||1700;
    s.speed=Math.min((c.speed||240)+g.t*6,c.maxSpeed||420);
    if(hit(i)&&s.jumps<(c.doubleJump?2:1)){s.vy=c.jump||-560;s.jumps++}
    s.vy+=grav*dt;s.y+=s.vy*dt;
    if(s.y>0){s.y=0;s.vy=0;s.jumps=0}
    s.spawn-=dt;
    if(s.spawn<=0){
      s.spawn=(c.gap||0.9)*(260/s.speed);
      var tall=Math.random()<(c.tall?0.45:0.2);
      s.obs.push({x:g.w+30,w:tall?22:30,h:tall?52:30});
      if(Math.random()<0.5)s.coins.push({x:g.w+70,y:-70});
    }
    for(var k=s.obs.length-1;k>=0;k--){
      var o=s.obs[k];o.x-=s.speed*dt;
      if(o.x<-60)s.obs.splice(k,1);
      if(o.x<108&&o.x+o.w>74&&s.y>-o.h){over(g,"Tripped on an obstacle.");return}
    }
    for(var j=s.coins.length-1;j>=0;j--){
      var co=s.coins[j];co.x-=s.speed*dt;
      if(co.x<108&&co.x>62&&s.y<-58){g.score+=5;s.coins.splice(j,1);continue}
      if(co.x<-30)s.coins.splice(j,1);
    }
    s.dist+=s.speed*dt;
    s.sc=(s.sc||0)+s.speed*dt*0.05;
    if(s.sc>=1){var add=Math.floor(s.sc);g.score+=add;s.sc-=add}
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,ground=g.h-46;
    c.fillStyle=p.bg;c.fillRect(0,0,g.w,g.h);
    c.fillStyle="#191325";c.fillRect(0,ground,g.w,g.h-ground);
    c.fillStyle=p.c;c.fillRect(0,ground,g.w,3);
    for(var k=0;k<s.obs.length;k++){var o=s.obs[k];c.fillStyle=p.a;c.fillRect(o.x,ground-o.h,o.w,o.h)}
    for(var j=0;j<s.coins.length;j++){c.fillStyle=p.d;c.beginPath();c.arc(s.coins[j].x,ground+s.coins[j].y,7,0,7);c.fill()}
    c.fillStyle=p.b;rrect(c,74,ground+s.y-34,30,34,5);c.fill();
    c.fillStyle=p.ink;c.fillRect(96,ground+s.y-26,10,6);
  }
};

/* ---------------- 5. space shooter ---------------- */
ENGINES.shooter={w:480,h:360,
  init:function(g){g.s={x:g.w/2,bullets:[],foes:[],spawn:0.5,fire:0,lives:g.cfg.lives||3}},
  update:function(g,dt,i){
    var s=g.s,c=g.cfg;
    s.x=clamp(i.ptr.inside?i.ptr.x:s.x+ax(i)*360*dt,20,g.w-20);
    s.fire-=dt;
    if(s.fire<=0){s.fire=c.rate||0.18;s.bullets.push({x:s.x,y:g.h-46,vy:-420})}
    for(var b=s.bullets.length-1;b>=0;b--){s.bullets[b].y+=s.bullets[b].vy*dt;if(s.bullets[b].y<-10)s.bullets.splice(b,1)}
    s.spawn-=dt;
    if(s.spawn<=0){
      s.spawn=(c.spawn||0.85)*Math.max(0.45,1-g.t/90);
      var n=c.pairs?2:1;
      for(var k=0;k<n;k++)s.foes.push({x:rnd(28,g.w-28),y:-20,vy:(c.foeSpeed||70)+Math.random()*30,hp:c.tank?2:1});
    }
    for(var f=s.foes.length-1;f>=0;f--){
      var o=s.foes[f];o.y+=o.vy*dt;o.x+=Math.sin(g.t*2+f)*18*dt;
      if(o.y>g.h-20){s.foes.splice(f,1);s.lives--;if(s.lives<=0){over(g,"The line broke.");return}continue}
      for(var q=s.bullets.length-1;q>=0;q--){
        var bl=s.bullets[q];
        if(Math.abs(bl.x-o.x)<16&&Math.abs(bl.y-o.y)<16){
          s.bullets.splice(q,1);o.hp--;
          if(o.hp<=0){s.foes.splice(f,1);g.score+=20}
          break;
        }
      }
    }
  },
  draw:function(g,c){
    var s=g.s,p=g.pal;c.fillStyle=p.bg;c.fillRect(0,0,g.w,g.h);
    for(var st=0;st<40;st++){c.fillStyle="rgba(255,255,255,.14)";var yy=(st*37+g.t*40)%g.h;c.fillRect((st*61)%g.w,yy,1.5,3)}
    for(var b=0;b<s.bullets.length;b++){c.fillStyle=p.d;c.fillRect(s.bullets[b].x-1.5,s.bullets[b].y,3,10)}
    for(var f=0;f<s.foes.length;f++){
      var o=s.foes[f];c.fillStyle=o.hp>1?p.c:p.a;
      c.beginPath();c.moveTo(o.x,o.y+14);c.lineTo(o.x-14,o.y-10);c.lineTo(o.x+14,o.y-10);c.closePath();c.fill();
    }
    c.fillStyle=p.b;c.beginPath();c.moveTo(s.x,g.h-52);c.lineTo(s.x-15,g.h-24);c.lineTo(s.x+15,g.h-24);c.closePath();c.fill();
    for(var l=0;l<s.lives;l++){c.fillStyle=p.d;c.fillRect(12+l*12,g.h-10,7,4)}
  }
};

/* ---------------- 6. asteroids ---------------- */
ENGINES.rocks={w:480,h:360,
  init:function(g){
    var s={x:g.w/2,y:g.h/2,a:-Math.PI/2,vx:0,vy:0,rocks:[],bullets:[],cool:0,lives:g.cfg.lives||3};
    for(var k=0;k<(g.cfg.count||4);k++)s.rocks.push(this.rock(g));
    g.s=s;
  },
  rock:function(g){
    return {x:rnd(0,g.w),y:rnd(0,g.h),r:rnd(16,34),vx:rnd(-40,40),vy:rnd(-40,40),hp:2};
  },
  update:function(g,dt,i){
    var s=g.s,c=g.cfg;
    if(ax(i))s.a+=ax(i)*3.4*dt;
    if(i.keys.has("ArrowUp")||i.keys.has("KeyW")||i.ptr.down){
      s.vx+=Math.cos(s.a)*260*dt;s.vy+=Math.sin(s.a)*260*dt;
    }
    s.vx*=0.995;s.vy*=0.995;
    s.x=(s.x+s.vx*dt+g.w)%g.w;s.y=(s.y+s.vy*dt+g.h)%g.h;
    s.cool-=dt;
    if(s.cool<=0&&act(i)){s.cool=0.22;s.bullets.push({x:s.x,y:s.y,vx:Math.cos(s.a)*430,vy:Math.sin(s.a)*430,life:1.4})}
    for(var b=s.bullets.length-1;b>=0;b--){
      var bl=s.bullets[b];bl.x+=bl.vx*dt;bl.y+=bl.vy*dt;bl.life-=dt;
      if(bl.life<=0)s.bullets.splice(b,1);
    }
    for(var k=s.rocks.length-1;k>=0;k--){
      var r=s.rocks[k];r.x=(r.x+r.vx*dt+g.w)%g.w;r.y=(r.y+r.vy*dt+g.h)%g.h;
      for(var q=s.bullets.length-1;q>=0;q--){
        var bb=s.bullets[q];
        if(Math.hypot(bb.x-r.x,bb.y-r.y)<r.r){
          s.bullets.splice(q,1);r.hp--;g.score+=25;
          if(r.hp<=0){s.rocks.splice(k,1);if(!s.rocks.length){over(g,"Field cleared.","win");return}}
          break;
        }
      }
      if(Math.hypot(s.x-r.x,s.y-r.y)<r.r+8){
        s.lives--;if(s.lives<=0){over(g,"Ship destroyed.");return}
        s.x=g.w/2;s.y=g.h/2;s.vx=0;s.vy=0;
      }
    }
    if(!s.rocks.length&&g.cfg.endless)s.rocks.push(this.rock(g));
  },
  draw:function(g,c){
    var s=g.s,p=g.pal;c.fillStyle=p.bg;c.fillRect(0,0,g.w,g.h);
    c.strokeStyle=p.a;c.lineWidth=2;
    for(var k=0;k<s.rocks.length;k++){var r=s.rocks[k];c.beginPath();c.arc(r.x,r.y,r.r,0,7);c.stroke()}
    c.fillStyle=p.d;
    for(var b=0;b<s.bullets.length;b++){c.fillRect(s.bullets[b].x-1.5,s.bullets[b].y-1.5,3,3)}
    c.save();c.translate(s.x,s.y);c.rotate(s.a);
    c.strokeStyle=p.ink;c.lineWidth=2;c.beginPath();c.moveTo(11,0);c.lineTo(-8,7);c.lineTo(-8,-7);c.closePath();c.stroke();
    c.restore();
    for(var l=0;l<s.lives;l++){c.fillStyle=p.c;c.beginPath();c.arc(14+l*12,g.h-10,4,0,7);c.fill()}
  }
};

/* ---------------- 7. pong ---------------- */
ENGINES.pong={w:480,h:360,
  init:function(g){
    var c=g.cfg;
    g.s={py:g.h/2,ry:g.h/2,ph:c.ph||70,ball:{x:g.w/2,y:g.h/2,vx:(c.speed||210)*(Math.random()<0.5?-1:1),vy:rnd(-90,90)},
      me:0,them:0,target:c.target||7,ai:c.ai||2.2};
  },
  serve:function(g,dir){g.s.ball={x:g.w/2,y:g.h/2,vx:(g.cfg.speed||210)*dir,vy:rnd(-80,80)}},
  update:function(g,dt,i){
    var s=g.s,b=s.ball,w=g.w,h=g.h;
    var want=i.ptr.inside?i.ptr.y:s.py+ay(i)*330*dt;
    s.py=clamp(want,s.ph/2,h-s.ph/2);
    var aim=h/2;
    if(b.vx>0)aim=b.y+rnd(-14,14);
    s.ry+=clamp(aim-s.ry,-s.ai*70*dt,s.ai*70*dt);
    s.ry=clamp(s.ry,s.ph/2,h-s.ph/2);
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.y<8){b.y=8;b.vy=Math.abs(b.vy)}
    if(b.y>h-8){b.y=h-8;b.vy=-Math.abs(b.vy)}
    var lx=22,rx=w-22;
    if(b.vx<0&&b.x<lx+8&&b.x>lx-10&&Math.abs(b.y-s.py)<s.ph/2+6){
      b.x=lx+8;b.vx=Math.abs(b.vx)*1.03;b.vy=((b.y-s.py)/(s.ph/2))*160;
    }
    if(b.vx>0&&b.x>rx-8&&b.x<rx+10&&Math.abs(b.y-s.ry)<s.ph/2+6){
      b.x=rx-8;b.vx=-Math.abs(b.vx)*1.03;b.vy=((b.y-s.ry)/(s.ph/2))*160;
    }
    if(b.x<-14){s.them++;if(s.them>=s.target){over(g,"The machine took the set.");return}this.serve(g,1)}
    if(b.x>w+14){s.me++;g.score+=50;if(s.me>=s.target){over(g,"Set won.","win");return}this.serve(g,-1)}
  },
  draw:function(g,c){
    var s=g.s,p=g.pal;c.fillStyle=p.bg;c.fillRect(0,0,g.w,g.h);
    c.strokeStyle="rgba(255,255,255,.18)";c.setLineDash([6,8]);c.beginPath();c.moveTo(g.w/2,0);c.lineTo(g.w/2,g.h);c.stroke();c.setLineDash([]);
    c.fillStyle=p.b;c.fillRect(18,s.py-s.ph/2,8,s.ph);
    c.fillStyle=p.c;c.fillRect(g.w-26,s.ry-s.ph/2,8,s.ph);
    c.fillStyle="#fff";c.beginPath();c.arc(s.ball.x,s.ball.y,7,0,7);c.fill();
    text(c,s.me,g.w/2-24,26,18,p.ink,"right");text(c,s.them,g.w/2+24,26,18,p.muted,"left");
  }
};

/* ---------------- 8. falling blocks ---------------- */
ENGINES.blocks={w:480,h:360,
  shapes:[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]],
  init:function(g){
    var c=g.cfg;
    g.s={cols:c.cols||10,rows:20,board:[],cur:null,drop:0,speed:c.speed||1.1,lines:0,prev:false,soft:false};
    for(var r=0;r<20;r++){g.s.board.push(new Array(g.s.cols).fill(0))}
    this.spawn(g);
  },
  spawn:function(g){
    var s=g.s,sh=this.shapes[ri(0,this.shapes.length-1)],col=ri(1,4);
    s.cur={m:sh.map(function(r){return r.slice()}),x:Math.floor((s.cols-sh[0].length)/2),y:0,c:col};
    if(this.collide(g,s.cur,0,0)){over(g,"The stack reached the top.");return false}
    return true;
  },
  collide:function(g,p,dx,dy){
    var s=g.s;
    for(var y=0;y<p.m.length;y++)for(var x=0;x<p.m[y].length;x++){
      if(!p.m[y][x])continue;
      var nx=p.x+x+dx,ny=p.y+y+dy;
      if(nx<0||nx>=s.cols||ny>=s.rows)return true;
      if(ny>=0&&s.board[ny][nx])return true;
    }
    return false;
  },
  rotate:function(g){
    var p=g.s.cur,m=p.m,n=m.length,out=[];
    for(var y=0;y<m[0].length;y++){out.push([]);for(var x=0;x<n;x++)out[y].push(m[n-1-x][y])}
    var test={x:p.x,y:p.y,m:out,c:p.c};
    if(!this.collide(g,test,0,0))p.m=out;
  },
  lock:function(g){
    var s=g.s,p=s.cur;
    for(var y=0;y<p.m.length;y++)for(var x=0;x<p.m[y].length;x++)
      if(p.m[y][x]&&p.y+y>=0)s.board[p.y+y][p.x+x]=p.c;
    var cleared=0;
    for(var r=s.rows-1;r>=0;r--){
      var full=s.board[r].every(function(v){return v});
      if(full){s.board.splice(r,1);s.board.unshift(new Array(s.cols).fill(0));cleared++;r++}
    }
    if(cleared){s.lines+=cleared;g.score+=[0,100,250,450,700][cleared]||700}
    if(g.cfg.lines&&s.lines>=g.cfg.lines){over(g,"Line target reached.","win");return}
    this.spawn(g);
  },
  update:function(g,dt,i){
    var s=g.s;
    if(!s.cur)return;
    var click=hit(i)&&!s.prev; s.prev=hit(i);
    if(click)this.rotate(g);
    if(ax(i)<0&&!s.mvL){s.mvL=true;if(!this.collide(g,s.cur,-1,0))s.cur.x--}
    if(ax(i)>0&&!s.mvR){s.mvR=true;if(!this.collide(g,s.cur,1,0))s.cur.x++}
    if(!ax(i)){s.mvL=false;s.mvR=false}
    s.drop+=dt*(s.speed*((i.keys.has("ArrowDown")||i.keys.has("KeyS"))?8:1));
    while(s.drop>=1){
      s.drop-=1;
      if(!this.collide(g,s.cur,0,1))s.cur.y++;
      else{this.lock(g);if(g.over)return;break}
    }
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,cw=g.w/s.cols,ch=g.h/s.rows;
    var cols=[p.a,p.b,p.c,p.d];
    c.fillStyle="#0e0b14";c.fillRect(0,0,g.w,g.h);
    c.strokeStyle="rgba(255,255,255,.05)";
    for(var x=1;x<s.cols;x++){c.beginPath();c.moveTo(x*cw,0);c.lineTo(x*cw,g.h);c.stroke()}
    for(var r=0;r<s.rows;r++)for(var k=0;k<s.cols;k++){
      var v=s.board[r][k];if(!v)continue;
      c.fillStyle=cols[(v-1)%4];c.fillRect(k*cw+1,r*ch+1,cw-2,ch-2);
    }
    if(s.cur){
      for(var y=0;y<s.cur.m.length;y++)for(var q=0;q<s.cur.m[y].length;q++){
        if(!s.cur.m[y][q])continue;
        c.fillStyle=cols[(s.cur.c-1)%4];
        c.fillRect((s.cur.x+q)*cw+1,(s.cur.y+y)*ch+1,cw-2,ch-2);
      }
    }
  }
};

/* ---------------- 9. merge tiles ---------------- */
ENGINES.merge={w:480,h:360,
  init:function(g){
    var n=g.cfg.size||4;
    g.s={n:n,grid:[],prev:false,moves:0};
    for(var r=0;r<n;r++)g.s.grid.push(new Array(n).fill(0));
    for(var k=0;k<2;k++)this.add(g);
  },
  add:function(g){
    var s=g.s,free=[];
    for(var r=0;r<s.n;r++)for(var c=0;c<s.n;c++)if(!s.grid[r][c])free.push([r,c]);
    if(!free.length)return;
    var p=free[ri(0,free.length-1)];
    s.grid[p[0]][p[1]]=Math.random()<0.9?2:4;
  },
  slide:function(g,dir){
    var s=g.s,n=s.n,grid=s.grid,moved=false;
    function line(vals){
      var out=vals.filter(function(v){return v}),res=[];
      for(var k=0;k<out.length;k++){
        if(out[k]===out[k+1]){res.push(out[k]*2);g.score+=out[k]*2;k++}
        else res.push(out[k]);
      }
      while(res.length<n)res.push(0);
      return res;
    }
    for(var k=0;k<n;k++){
      var line0=[];
      for(var j=0;j<n;j++)line0.push(dir==="left"||dir==="right"?grid[k][j]:grid[j][k]);
      if(dir==="right"||dir==="down")line0.reverse();
      var res=line(line0);
      if(dir==="right"||dir==="down")res.reverse();
      for(var q=0;q<n;q++){
        var nr=dir==="left"||dir==="right"?k:q, nc=dir==="left"||dir==="right"?q:k;
        if(grid[nr][nc]!==res[q])moved=true;
        grid[nr][nc]=res[q];
      }
    }
    return moved;
  },
  best:function(g){
    var s=g.s;
    for(var r=0;r<s.n;r++)for(var c=0;c<s.n;c++)if(s.grid[r][c]===g.cfg.target)return true;
    return false;
  },
  canMove:function(g){
    var s=g.s,n=s.n;
    for(var r=0;r<n;r++)for(var c=0;c<n;c++){
      if(!s.grid[r][c])return true;
      if(c+1<n&&s.grid[r][c]===s.grid[r][c+1])return true;
      if(r+1<n&&s.grid[r][c]===s.grid[r+1][c])return true;
    }
    return false;
  },
  update:function(g,dt,i){
    var s=g.s,dir=null;
    if(i.pressed.has("ArrowLeft")||i.pressed.has("KeyA"))dir="left";
    else if(i.pressed.has("ArrowRight")||i.pressed.has("KeyD"))dir="right";
    else if(i.pressed.has("ArrowUp")||i.pressed.has("KeyW"))dir="up";
    else if(i.pressed.has("ArrowDown")||i.pressed.has("KeyS"))dir="down";
    if(!dir)return;
    if(this.slide(g,dir)){s.moves++;this.add(g);
      if(this.best(g)){over(g,"Tile "+g.cfg.target+" reached.","win");return}
      if(!this.canMove(g)){over(g,"No moves left.");return}
    }
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,n=s.n,pad=8,size=Math.min(g.w,g.h)-pad*2,cell=(size-pad*(n-1))/n;
    var ox=(g.w-size)/2,oy=(g.h-size)/2;
    c.fillStyle="#120f1a";c.fillRect(0,0,g.w,g.h);
    var cols={2:p.b,4:p.d,8:p.a,16:p.c,32:"#c084fc",64:"#f472b6",128:"#fb923c",256:"#4ade80",512:"#38bdf8",1024:"#facc15",2048:"#f87171"};
    for(var r=0;r<n;r++)for(var q=0;q<n;q++){
      var x=ox+q*(cell+pad),y=oy+r*(cell+pad),v=s.grid[r][q];
      c.fillStyle=v?(cols[v]||"#fff"):"#1e1a2a";
      rrect(c,x,y,cell,cell,6);c.fill();
      if(v){
        c.fillStyle=v>4?"#14101a":"#0b0910";
        text(c,String(v),x+cell/2,y+cell/2,Math.max(12,cell*(String(v).length>2?0.26:0.34)),c.fillStyle,"center");
      }
    }
  }
};

/* ---------------- 10. mine grid ---------------- */
ENGINES.mines={w:480,h:360,
  init:function(g){
    var c=g.cfg,w=c.w||9,h=c.h||9,mines=c.mines||10;
    var s={w:w,h:h,mines:mines,cells:[],started:false,flags:0,prev:false,dead:false};
    for(var r=0;r<h;r++){s.cells.push([]);for(var q=0;q<w;q++)s.cells[r].push({m:0,open:false,flag:false,n:0})}
    var placed=0;
    while(placed<mines){
      var rr=ri(0,h-1),cc=ri(0,w-1);
      if(!s.cells[rr][cc].m){s.cells[rr][cc].m=1;placed++}
    }
    for(var y=0;y<h;y++)for(var x=0;x<w;x++){
      var n=0;
      for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){
        var yy=y+dy,xx=x+dx;
        if(yy>=0&&yy<h&&xx>=0&&xx<w&&s.cells[yy][xx].m)n++;
      }
      s.cells[y][x].n=n;
    }
    g.s=s;
  },
  open:function(g,x,y){
    var s=g.s,cell=s.cells[y][x];
    if(cell.open||cell.flag)return;
    cell.open=true;
    if(cell.m){s.dead=true;over(g,"Mine hit.");return}
    g.score+=5;
    if(!cell.n){
      for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){
        var yy=y+dy,xx=x+dx;
        if(yy>=0&&yy<s.h&&xx>=0&&xx<s.w&&!s.cells[yy][xx].open)this.open(g,xx,yy);
      }
    }
    var left=0;
    for(var r=0;r<s.h;r++)for(var q=0;q<s.w;q++)if(!s.cells[r][q].m&&!s.cells[r][q].open)left++;
    if(!left&&!g.over){g.score+=100;over(g,"Field cleared.","win")}
  },
  update:function(g,dt,i){
    var s=g.s;
    var down=i.ptr.down,click=down&&!s.prev;s.prev=down;
    if(!click||s.dead)return;
    var cell=Math.min(g.w,g.h)-12,cw=cell/s.w,ch=cell/s.h,ox=(g.w-cell)/2,oy=(g.h-cell)/2;
    var x=Math.floor((i.ptr.x-ox)/cw),y=Math.floor((i.ptr.y-oy)/ch);
    if(x<0||y<0||x>=s.w||y>=s.h)return;
    if(i.keys.has("ShiftLeft")||i.keys.has("ShiftRight")){
      var c=s.cells[y][x];
      if(!c.open){c.flag=!c.flag;s.flags+=c.flag?1:-1}
    } else this.open(g,x,y);
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,cell=Math.min(g.w,g.h)-12,cw=cell/s.w,ch=cell/s.h,ox=(g.w-cell)/2,oy=(g.h-cell)/2;
    c.fillStyle="#0d0b12";c.fillRect(0,0,g.w,g.h);
    for(var y=0;y<s.h;y++)for(var x=0;x<s.w;x++){
      var cl=s.cells[y][x],px=ox+x*cw,py=oy+y*ch;
      c.fillStyle=cl.open?(cl.m?"#3a1018":"#1c1830"):"#262038";
      c.fillRect(px+1,py+1,cw-2,ch-2);
      if(cl.open&&cl.m){c.fillStyle=p.c;c.beginPath();c.arc(px+cw/2,py+ch/2,cw*0.18,0,7);c.fill()}
      else if(cl.open&&cl.n){text(c,String(cl.n),px+cw/2,py+ch/2,cw*0.45,p.ink,"center")}
      else if(cl.flag){text(c,"F",px+cw/2,py+ch/2,cw*0.4,p.a,"center")}
    }
    text(c,"MINES "+s.mines+" · FLAGS "+s.flags,ox,oy-10,10,p.muted,"left");
  }
};

/* ---------------- 11. memory pairs ---------------- */
ENGINES.memory={w:480,h:360,
  init:function(g){
    var pairs=g.cfg.pairs||8,vals=[];
    for(var k=0;k<pairs;k++){vals.push(k+1);vals.push(k+1)}
    for(var i=vals.length-1;i>0;i--){var j=ri(0,i),t=vals[i];vals[i]=vals[j];vals[j]=t}
    g.s={cards:vals.map(function(v){return {v:v,open:false,done:false}}),a:-1,b:-1,wait:0,prev:false,moves:0};
  },
  update:function(g,dt,i){
    var s=g.s;
    if(s.wait>0){
      s.wait-=dt;
      if(s.wait<=0){
        if(s.a>-1&&s.b>-1){
          if(s.cards[s.a].v===s.cards[s.b].v){
            s.cards[s.a].done=s.cards[s.b].done=true;g.score+=20;
          } else {s.cards[s.a].open=s.cards[s.b].open=false}
        }
        s.a=-1;s.b=-1;
        if(s.cards.every(function(c){return c.done})){
          over(g,"All pairs found in "+s.moves+" moves.","win");return;
        }
      }
      return;
    }
    var down=i.ptr.down,click=down&&!s.prev;s.prev=down;
    if(!click)return;
    var n=s.cards.length,cols=Math.ceil(Math.sqrt(n*1.6)),rows=Math.ceil(n/cols);
    var pad=8,cw=(g.w-pad*2-(cols-1)*8)/cols,ch=(g.h-pad*2-(rows-1)*8)/rows;
    var x=Math.floor((i.ptr.x-pad)/(cw+8)),y=Math.floor((i.ptr.y-pad)/(ch+8));
    var idx=y*cols+x;
    if(x<0||y<0||x>=cols||y>=rows||idx>=n)return;
    var card=s.cards[idx];
    if(card.done||card.open)return;
    card.open=true;s.moves++;
    if(s.a<0)s.a=idx;else{s.b=idx;s.wait=0.55}
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,n=s.cards.length,cols=Math.ceil(Math.sqrt(n*1.6)),rows=Math.ceil(n/cols);
    var pad=8,cw=(g.w-pad*2-(cols-1)*8)/cols,ch=(g.h-pad*2-(rows-1)*8)/rows;
    c.fillStyle="#0d0b13";c.fillRect(0,0,g.w,g.h);
    var cols4=[p.a,p.b,p.c,p.d,"#c084fc","#4ade80","#f472b6","#38bdf8","#fb923c","#facc15"];
    for(var k=0;k<n;k++){
      var x=pad+(k%cols)*(cw+8),y=pad+Math.floor(k/cols)*(ch+8),card=s.cards[k];
      if(card.open||card.done){
        c.fillStyle=cols4[(card.v-1)%cols4.length];
        rrect(c,x,y,cw,ch,7);c.fill();
        text(c,String(card.v),x+cw/2,y+ch/2,Math.min(cw,ch)*0.44,"#14101a","center");
      } else {
        c.fillStyle="#241d34";rrect(c,x,y,cw,ch,7);c.fill();
        c.strokeStyle="rgba(255,255,255,.08)";c.stroke();
      }
    }
  }
};

/* ---------------- 12. sequence pads ---------------- */
ENGINES.simon={w:480,h:360,
  init:function(g){
    g.s={seq:[],idx:0,flash:-1,flashT:0,showing:true,prev:false,step:0};
    this.push(g);
  },
  push:function(g){g.s.seq.push(ri(0,3));g.s.showing=true;g.s.idx=0;g.s.step=0;g.s.flashT=0.35;g.s.flash=g.s.seq[0]},
  update:function(g,dt,i){
    var s=g.s;
    if(s.showing){
      s.flashT-=dt;
      if(s.flashT<=0){
        s.flash=-1;
        if(s.step<s.seq.length-1){s.step++;s.flash=s.seq[s.step];s.flashT=0.34}
        else {s.showing=false;s.idx=0}
      }
      return;
    }
    var down=i.ptr.down,click=down&&!s.prev;s.prev=down;
    if(!click)return;
    var q=(i.ptr.y>g.h/2?2:0)+(i.ptr.x>g.w/2?1:0);
    if(q===s.seq[s.idx]){
      g.score+=10;s.idx++;
      if(s.idx>=s.seq.length){
        if(s.seq.length>=g.cfg.goal){over(g,"Sequence mastered.","win");return}
        this.push(g);
      }
    } else over(g,"Wrong pad.");
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,cols=[p.a,p.b,p.c,p.d];
    c.fillStyle="#0a0810";c.fillRect(0,0,g.w,g.h);
    for(var k=0;k<4;k++){
      var x=(k%2)*(g.w/2),y=Math.floor(k/2)*(g.h/2);
      c.fillStyle=s.flash===k?"#fff":cols[k];
      c.globalAlpha=s.flash===k?0.95:0.75;
      rrect(c,x+10,y+10,g.w/2-20,g.h/2-20,14);c.fill();
      c.globalAlpha=1;
    }
    text(c,"ROUND "+s.seq.length,g.w/2,18,12,p.ink,"center");
  }
};

/* ---------------- 13. tap the mole ---------------- */
ENGINES.whack={w:480,h:360,
  init:function(g){
    g.s={holes:[],up:-1,life:0,spawn:0.6,time:g.cfg.time||30,prev:false,hits:0};
    for(var k=0;k<9;k++)g.s.holes.push({x:(k%3),y:Math.floor(k/3)});
  },
  update:function(g,dt,i){
    var s=g.s;
    s.time-=dt;
    if(s.time<=0){over(g,s.hits+" hits before the clock ran out.","win");return}
    s.life-=dt;s.spawn-=dt;
    if(s.life<=0)s.up=-1;
    if(s.spawn<=0&&s.up<0){
      s.up=ri(0,8);
      s.life=Math.max(0.45,(g.cfg.up||1.05)-g.t*0.012);
      s.spawn=(g.cfg.rate||0.75)*Math.max(0.45,1-g.t/40);
    }
    var down=i.ptr.down,click=down&&!s.prev;s.prev=down;
    if(!click)return;
    var cw=g.w/3,ch=g.h/3;
    var hx=Math.floor(i.ptr.x/cw),hy=Math.floor(i.ptr.y/ch),idx=hy*3+hx;
    if(idx===s.up){
      g.score+=10;s.hits++;s.up=-1;s.life=0;
    } else {s.time-=1.5}
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,cw=g.w/3,ch=g.h/3;
    c.fillStyle="#0c1014";c.fillRect(0,0,g.w,g.h);
    for(var k=0;k<9;k++){
      var x=(k%3)*cw,y=Math.floor(k/3)*ch;
      c.fillStyle="#161d24";rrect(c,x+8,y+8,cw-16,ch-16,12);c.fill();
      if(k===s.up){
        c.fillStyle=p.a;c.beginPath();c.arc(x+cw/2,y+ch/2,Math.min(cw,ch)*0.26,0,7);c.fill();
        c.fillStyle="#1a1206";c.beginPath();c.arc(x+cw/2-7,y+ch/2-5,3,0,7);c.fill();c.beginPath();c.arc(x+cw/2+7,y+ch/2-5,3,0,7);c.fill();
      }
    }
    text(c,Math.ceil(s.time)+"s",g.w-12,16,12,p.b,"right");
  }
};

/* ---------------- 14. maze runner ---------------- */
ENGINES.maze={w:480,h:360,
  init:function(g){
    var c=g.cfg,n=c.size||9;
    var s={n:n,cells:[],px:0,py:0,keys:[],got:0,time:c.time||45,prev:false,exit:{x:n-1,y:n-1}};
    for(var y=0;y<n;y++){s.cells.push([]);for(var x=0;x<n;x++)s.cells[y].push({n:1,e:1,s:1,w:1,v:false})}
    var stack=[{x:0,y:0}];s.cells[0][0].v=true;
    while(stack.length){
      var cur=stack[stack.length-1],opts=[];
      [[1,0,-1,0],[ -1,0,1,0],[0,1,0,-1],[0,-1,0,1]].forEach(function(d){
        var nx=cur.x+d[0],ny=cur.y+d[1];
        if(nx>=0&&ny>=0&&nx<n&&ny<n&&!s.cells[ny][nx].v)opts.push({x:nx,y:ny,d:d});
      });
      if(!opts.length){stack.pop();continue}
      var pick=opts[ri(0,opts.length-1)],a=s.cells[cur.y][cur.x],b=s.cells[pick.y][pick.x];
      if(pick.d[0]===1){a.e=0;b.w=0}else if(pick.d[0]===-1){a.w=0;b.e=0}
      else if(pick.d[1]===1){a.s=0;b.n=0}else{a.n=0;b.s=0}
      b.v=true;stack.push({x:pick.x,y:pick.y});
    }
    var want=c.keys||3,tries=0;
    while(s.keys.length<want&&tries++<300){
      var kx=ri(1,n-2),ky=ri(1,n-2);
      if(kx===s.exit.x&&ky===s.exit.y)continue;
      if(s.keys.some(function(q){return q.x===kx&&q.y===ky}))continue;
      s.keys.push({x:kx,y:ky});
    }
    g.s=s;
  },
  update:function(g,dt,i){
    var s=g.s;
    s.time-=dt;
    if(s.time<=0){over(g,"Out of time in the maze.");return}
    var d=null;
    if(i.pressed.has("ArrowLeft")||i.pressed.has("KeyA"))d="w";
    else if(i.pressed.has("ArrowRight")||i.pressed.has("KeyD"))d="e";
    else if(i.pressed.has("ArrowUp")||i.pressed.has("KeyW"))d="n";
    else if(i.pressed.has("ArrowDown")||i.pressed.has("KeyS"))d="s";
    if(!d)return;
    var cell=s.cells[s.py][s.px];
    if(cell[d])return;
    if(d==="w")s.px--;else if(d==="e")s.px++;else if(d==="n")s.py--;else s.py++;
    for(var k=s.keys.length-1;k>=0;k--){
      if(s.keys[k].x===s.px&&s.keys[k].y===s.py){s.keys.splice(k,1);s.got++;g.score+=25}
    }
    if(s.px===s.exit.x&&s.py===s.exit.y){
      if(s.got>=(g.cfg.keys||3)){g.score+=100;over(g,"Maze solved.","win")}
    }
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,n=s.n,size=Math.min(g.w,g.h)-16,cs=size/n,ox=(g.w-size)/2,oy=(g.h-size)/2;
    c.fillStyle="#0b0a10";c.fillRect(0,0,g.w,g.h);
    c.strokeStyle=p.b;c.lineWidth=2;c.beginPath();
    for(var y=0;y<n;y++)for(var x=0;x<n;x++){
      var cl=s.cells[y][x],X=ox+x*cs,Y=oy+y*cs;
      if(cl.n){c.moveTo(X,Y);c.lineTo(X+cs,Y)}
      if(cl.w){c.moveTo(X,Y);c.lineTo(X,Y+cs)}
      if(y===n-1&&cl.s){c.moveTo(X,Y+cs);c.lineTo(X+cs,Y+cs)}
      if(x===n-1&&cl.e){c.moveTo(X+cs,Y);c.lineTo(X+cs,Y+cs)}
    }
    c.stroke();
    c.fillStyle=p.d;c.fillRect(ox+s.exit.x*cs+cs*0.25,oy+s.exit.y*cs+cs*0.25,cs*0.5,cs*0.5);
    c.fillStyle=p.a;
    for(var k=0;k<s.keys.length;k++){c.beginPath();c.arc(ox+s.keys[k].x*cs+cs/2,oy+s.keys[k].y*cs+cs/2,cs*0.18,0,7);c.fill()}
    c.fillStyle=p.c;c.beginPath();c.arc(ox+s.px*cs+cs/2,oy+s.py*cs+cs/2,cs*0.3,0,7);c.fill();
    text(c,Math.ceil(s.time)+"s · keys "+s.got+"/"+(g.cfg.keys||3),ox,oy-9,10,p.muted,"left");
  }
};

/* ---------------- 15. tower stack ---------------- */
ENGINES.stack={w:480,h:360,
  init:function(g){
    var w0=Math.round(g.w*(g.cfg.startW||0.28));
    g.s={rows:[{x:0,w:g.w}],cur:{x:ri(0,g.w-w0),w:w0},dir:1,speed:g.cfg.speed||230,y:g.h-30,shift:0,prev:false};
  },
  update:function(g,dt,i){
    var s=g.s;
    s.cur.x+=s.dir*s.speed*dt;
    if(s.cur.x<0){s.cur.x=0;s.dir=1}
    if(s.cur.x+s.cur.w>g.w){s.cur.x=g.w-s.cur.w;s.dir=-1}
    var down=i.ptr.down||i.pressed.has("Space"),click=down&&!s.prev;s.prev=down;
    if(!click)return;
    var last=s.rows[s.rows.length-1];
    var left=Math.max(s.cur.x,last.x),right=Math.min(s.cur.x+s.cur.w,last.x+last.w);
    if(right-left<4){over(g,"Missed the tower.");return}
    s.rows.push({x:left,w:right-left});
    g.score+=10+Math.floor((right-left)/10);
    s.cur={x:left,w:right-left};
    s.dir=1;s.speed=Math.min(430,s.speed+9);
    s.y-=20;
    if(s.y<70){s.shift+=20;s.y+=20}
    if(s.rows.length>=g.cfg.target){over(g,"Tower target reached.","win");return}
  },
  draw:function(g,c){
    var s=g.s,p=g.pal;
    c.fillStyle="#0a0910";c.fillRect(0,0,g.w,g.h);
    for(var k=0;k<s.rows.length;k++){
      var r=s.rows[k],y=g.h-30-(k*20)+s.shift;
      if(y<-30||y>g.h)continue;
      c.fillStyle=[p.a,p.b,p.c,p.d][k%4];
      c.fillRect(r.x,y,r.w,18);
    }
    if(!g.over){
      c.fillStyle=p.c;c.fillRect(s.cur.x,s.y+s.shift,s.cur.w,18);
    }
  }
};

/* ---------------- 16. dodge rain ---------------- */
ENGINES.dodge={w:480,h:360,
  init:function(g){
    g.s={x:g.w/2,r:12,drops:[],spawn:0.4,time:g.cfg.time||25,speed:g.cfg.speed||120,passed:0};
  },
  update:function(g,dt,i){
    var s=g.s;
    s.time-=dt;
    if(s.time<=0){over(g,"Survived the shower.","win");return}
    var want=i.ptr.inside?i.ptr.x:s.x+ax(i)*300*dt;
    s.x=clamp(want,s.r,g.w-s.r);
    s.spawn-=dt;
    if(s.spawn<=0){
      s.spawn=Math.max(0.12,(g.cfg.rate||0.42)-g.t*0.006);
      s.drops.push({x:rnd(10,g.w-10),y:-12,v:s.speed+rnd(0,70),r:rnd(5,11)});
    }
    for(var k=s.drops.length-1;k>=0;k--){
      var d=s.drops[k];d.y+=d.v*dt;
      if(d.y>g.h+14){s.drops.splice(k,1);s.passed++;g.score+=5;continue}
      if(Math.hypot(d.x-s.x,d.y-(g.h-24))<d.r+s.r){over(g,"Hit by a falling block.");return}
    }
  },
  draw:function(g,c){
    var s=g.s,p=g.pal;
    c.fillStyle="#08070d";c.fillRect(0,0,g.w,g.h);
    for(var k=0;k<s.drops.length;k++){
      var d=s.drops[k];c.fillStyle=p.b;
      c.beginPath();c.arc(d.x,d.y,d.r,0,7);c.fill();
    }
    c.fillStyle=p.a;c.beginPath();c.arc(s.x,g.h-24,s.r,0,7);c.fill();
    text(c,Math.ceil(s.time)+"s",12,16,12,p.muted,"left");
  }
};

/* ---------------- 17. catch basket ---------------- */
ENGINES.catch={w:480,h:360,
  init:function(g){
    g.s={x:g.w/2,w:74,items:[],spawn:0.5,lives:g.cfg.lives||3,time:g.cfg.time||30,caught:0};
  },
  update:function(g,dt,i){
    var s=g.s;
    s.time-=dt;
    if(s.time<=0){over(g,"Caught "+s.caught+" in time.","win");return}
    var want=i.ptr.inside?i.ptr.x:s.x+ax(i)*330*dt;
    s.x=clamp(want,s.w/2,g.w-s.w/2);
    s.spawn-=dt;
    if(s.spawn<=0){
      s.spawn=Math.max(0.18,(g.cfg.rate||0.55)-g.t*0.008);
      s.items.push({x:rnd(20,g.w-20),y:-12,v:(g.cfg.speed||150)+rnd(0,60),bad:Math.random()<0.22});
    }
    for(var k=s.items.length-1;k>=0;k--){
      var it=s.items[k];it.y+=it.v*dt;
      if(it.y>g.h+12){
        s.items.splice(k,1);
        if(!it.bad){s.lives--;if(s.lives<=0){over(g,"Three drops missed.");return}}
        continue;
      }
      if(it.y>g.h-46&&it.y<g.h-8&&Math.abs(it.x-s.x)<s.w/2){
        s.items.splice(k,1);
        if(it.bad){s.lives--;if(s.lives<=0){over(g,"Basket bombed out.");return}}
        else {s.caught++;g.score+=10}
      }
    }
  },
  draw:function(g,c){
    var s=g.s,p=g.pal;
    c.fillStyle="#0a0d10";c.fillRect(0,0,g.w,g.h);
    for(var k=0;k<s.items.length;k++){
      var it=s.items[k];
      c.fillStyle=it.bad?p.c:p.a;
      c.beginPath();c.arc(it.x,it.y,9,0,7);c.fill();
    }
    c.fillStyle=p.b;c.fillRect(s.x-s.w/2,g.h-40,s.w,14);
    c.fillRect(s.x-s.w/2,g.h-26,4,14);c.fillRect(s.x+s.w/2-4,g.h-26,4,14);
    text(c,Math.ceil(s.time)+"s  ·  lives "+s.lives,12,16,12,p.muted,"left");
  }
};

/* ---------------- 18. lights out ---------------- */
ENGINES.lights={w:480,h:360,
  init:function(g){
    var n=g.cfg.size||4,s={n:n,cells:[],prev:false,moves:0};
    for(var r=0;r<n;r++){s.cells.push([]);for(var c2=0;c2<n;c2++)s.cells[r].push(0)}
    g.s=s;
    /* start from all-off and apply random taps, so every board is solvable */
    for(var k=0;k<Math.max(3,n+1);k++)this.toggle(g,ri(0,n-1),ri(0,n-1));
  },
  toggle:function(g,x,y){
    var s=g.s;
    [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var nx=x+d[0],ny=y+d[1];
      if(nx>=0&&ny>=0&&nx<s.n&&ny<s.n)s.cells[ny][nx]^=1;
    });
  },
  update:function(g,dt,i){
    var s=g.s,down=i.ptr.down,click=down&&!s.prev;s.prev=down;
    if(!click)return;
    var size=Math.min(g.w,g.h)-20,cs=size/s.n,ox=(g.w-size)/2,oy=(g.h-size)/2;
    var x=Math.floor((i.ptr.x-ox)/cs),y=Math.floor((i.ptr.y-oy)/cs);
    if(x<0||y<0||x>=s.n||y>=s.n)return;
    this.toggle(g,x,y);s.moves++;g.score+=2;
    var lit=0;
    for(var r=0;r<s.n;r++)for(var q=0;q<s.n;q++)lit+=s.cells[r][q];
    if(!lit){g.score+=100;over(g,"All lights out in "+s.moves+" moves.","win")}
  },
  draw:function(g,c){
    var s=g.s,p=g.pal,size=Math.min(g.w,g.h)-20,cs=size/s.n,ox=(g.w-size)/2,oy=(g.h-size)/2;
    c.fillStyle="#07060b";c.fillRect(0,0,g.w,g.h);
    for(var r=0;r<s.n;r++)for(var q=0;q<s.n;q++){
      var x=ox+q*cs,y=oy+r*cs;
      c.fillStyle=s.cells[r][q]?p.a:"#1b1726";
      rrect(c,x+3,y+3,cs-6,cs-6,6);c.fill();
    }
    text(c,"MOVES "+s.moves,ox,oy-9,10,p.muted,"left");
  }
};
