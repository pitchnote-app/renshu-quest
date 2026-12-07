/* ===== 競技の設定（ここを入れ替えれば他のスポーツにも使える） ===== */
/* ===== 練習メニュー（ジャンル別・図解つき） ===== */
const GRPS=[
  {id:'touch',  name:'ボールタッチ',     ic:'🦶', cat:'tec'},
  {id:'dribble',name:'ドリブル',         ic:'⚡', cat:'tec'},
  {id:'lift',   name:'リフティング',     ic:'🔁', cat:'tec'},
  {id:'kick',   name:'キック・シュート', ic:'🎯', cat:'tec'},
  {id:'agi',    name:'スピード・アジリティ', ic:'💨', cat:'phy'},
  {id:'power',  name:'パワー',           ic:'💥', cat:'phy'},
  {id:'stamina',name:'スタミナ',         ic:'❤️', cat:'phy'},
  {id:'core',   name:'体幹・バランス',   ic:'🧘', cat:'phy'},
  {id:'iq',     name:'頭のトレーニング', ic:'🧠', cat:'iq'},
  {id:'game',   name:'試合・チーム',     ic:'🏟️', cat:'game'},
  {id:'df',     name:'ディフェンス',     ic:'🛡️', cat:'tec'},
];
const M=(id,grp,name,lv,gain,d,how,rec)=>Object.assign({id,grp,cat:GRPS.find(g=>g.id===grp).cat,name,lv,gain,d,how,rec:null},rec||{});
const MENUS=[
  // ボールタッチ
  M('sole_roll','touch','足裏コロコロ',1,{touch:1,balance:0.3},'f_roll',['足裏で前後に転がす','左右の足を交代する','慣れたら顔を上げる'],{rec:'30秒で何回？',unit:'回'}),
  M('toetap','touch','トントン（足裏タッチ）',1,{touch:1,agility:0.3},'f_tap',['右足でタッチする','左足に交代する','リズムよく続ける'],{rec:'30秒で何回？',unit:'回'}),
  M('inside_tap','touch','インサイドタッチ',1,{touch:1,balance:0.3},'f_lr',['両足の間にボールを置く','足の内側で左右に動かす','慣れたら顔を上げる'],{rec:'30秒で何回？',unit:'回'}),
  M('sole_side','touch','足裏サイドロール',1,{touch:1,balance:.3},'f_side',['足の裏をボールの上にのせる','横へコロッと転がして、反対の足で止める','左右を行ったり来たり。慣れたら顔を上げて'],{rec:'30秒で何回？',unit:'回'}),
  M('inout','touch','インアウト',2,{touch:1,dribble:0.3},'f_inout',['足の内側でさわる','同じ足の外側でさわる','左右の足で行う'],{rec:'30秒で何セット？',unit:'セット'}),
  M('l_drag','touch','L字（引いて横へ）',2,{touch:1,agility:0.3},'f_l',['足裏で手前に引く','足の内側で横に出す','反対の足でも行う'],{rec:'30秒で何回？',unit:'回'}),
  M('v_turn','touch','Vターン',2,{touch:1,agility:0.3},'f_v',['足裏で斜め前から引く','反対側へ押し出す','左右を交代する'],{rec:'30秒で何回？',unit:'回'}),
  M('scissors','touch','またぎ（シザース）',2,{touch:1,dribble:0.3},'f_sc',['足をボールの内側から外へ回す','反対の足の外側で進む','左右で練習する'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('stepover','touch','ステップオーバー（外から内へ）',2,{touch:1,dribble:.3},'f_so',['ボールの前で、足を外側から内側へ回してまたぐ','体を内側へ大きくかたむけて、相手をだます','かたむけた方と逆へ、すばやくボールを運ぶ（はじめはゆっくりでOK）'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('cruyff','touch','クライフターン',2,{touch:1,agility:0.3},'f_cr',['けるふりをする','軸足の後ろへボールを通す','体の向きを変える'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('double_touch','touch','ダブルタッチ',3,{touch:1,dribble:0.3},'f_dt',['片足の内側で横へ動かす','反対の足で前へ出す','なめらかにつなげる'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('elastico','touch','エラシコ',3,{touch:1,dribble:0.3},'f_el',['足の外側で動かす','すぐ内側で切り返す','ゆっくりから始める'],{rec:'10回中何回できた？',unit:'回',max:10}),
  // ドリブル
  M('dribble','dribble','ジグザグドリブル',1,{dribble:1,touch:0.3},'c_zig',['コーンを5個並べる','ジグザグに進む','左右の足を使う'],{rec:'1往復のタイム',unit:'秒',lower:true,dec:true}),
  M('figure8','dribble','8の字ドリブル',1,{dribble:1,balance:0.3},'c_8',['コーンを2個置く','8の字に回る','逆向きでも回る'],{rec:'30秒で何周？',unit:'周'}),
  M('speed_drib','dribble','スピードドリブル',1,{dribble:1,speed:0.3},'c_line',['10m先に目印を置く','ボールを運びながら走る','安全に止まる'],{rec:'10mのタイム',unit:'秒',lower:true,dec:true}),
  M('weak_drib','dribble','苦手な足ドリブル',1,{dribble:1,touch:.3},'c_weak',['苦手な足だけでドリブルする','まっすぐ進んで、目印で折り返す','インサイドとアウトサイドの両方を使う'],{rec:'苦手な足で何m進めた？',unit:'m'}),
  M('out_zig','dribble','アウトサイドドリブル',2,{dribble:1,touch:0.3},'c_zig',['コーンを並べる','足の外側だけで進む','反対の足でも行う'],{rec:'1往復のタイム',unit:'秒',lower:true,dec:true}),
  M('stop_go','dribble','ストップ＆ゴー',2,{dribble:1,agility:0.3},'c_stop',['ドリブルで進む','足裏で止める','すばやく進む'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('turn_drill','dribble','方向転換ドリブル',2,{dribble:1,agility:0.3},'c_turn',['コーンまで進む','向きを変える','別のコーンへ進む'],{rec:'30秒で何回ターンできた？',unit:'回'}),
  M('head_up','dribble','顔上げドリブル',2,{dribble:1,iq:.4},'c_look',['まわりに目印を3つ置く','ドリブルしながら顔を上げて、目印を順番に見る','ボールは足元に近く。見えたら声に出してもOK']),
  M('cone_1v1','dribble','フェイント突破',3,{dribble:1,agility:0.3},'c_1v1',['コーンへ進む','フェイントをかける','横をすばやく通る'],{rec:'10回中何回できた？',unit:'回',max:10}),
  // リフティング
  M('lift_hand','lift','手から落としてワンタッチ',1,{touch:1,balance:0.3},'l_foot',['手から落とす','足の甲で軽くける','手でキャッチする'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('lift_bounce','lift','ワンバウンドリフティング',1,{touch:1,balance:0.3},'l_bounce',['地面にはずませる','足の甲でける','もう一度はずませる'],{rec:'連続で何回？',unit:'回'}),
  M('lift_thigh','lift','ももリフティング',1,{touch:1,balance:0.3},'l_thigh',['手から落とす','ももではずませる','キャッチして足を交代する'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('lift','lift','リフティング（インステップ）',2,{touch:1,balance:0.3},'l_foot',['足の甲でける','腰より低くはずませる','落とさず続ける'],{rec:'連続で何回？',unit:'回'}),
  M('lift_alt','lift','両足交互リフティング',2,{touch:1,balance:0.3},'l_foot',['右足でける','左足でける','交互に続ける'],{rec:'連続で何回？',unit:'回'}),
  M('lift_walk','lift','歩きながらリフティング',3,{touch:1,balance:0.3},'l_walk',['その場で始める','少しずつ前へ進む','安全な場所で続ける'],{rec:'何m進めた？',unit:'m'}),
  M('lift_head','lift','ヘディングリフティング',3,{touch:.8,balance:.3,power:.2},'l_head',['おでこでボールをまっすぐ上に','ひざを使ってリズムよく','目はボールから離さない'],{rec:'連続で何回？',unit:'回',hide:true}),   // 頭へのくり返しの衝撃をさけるため一覧から外した（前の記録は残す）
  // キック・シュート
  M('pass','kick','壁パス（インサイド）',1,{kick:1,touch:0.3},'k_wall',['壁から離れる','足の内側でパスする','戻ったボールを止める'],{rec:'30秒で何回できた？',unit:'回'}),
  M('trap','kick','トラップ（止めて蹴る）',1,{touch:1,kick:0.3},'k_trap',['壁へパスする','足元に止める','もう一度パスする'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('shoot','kick','インステップシュート',1,{kick:1,power:0.3},'k_goal',['ボールの横に軸足を置く','足の甲でける','正確さを意識する'],{rec:'10本中、何本決まった？',unit:'本',max:10}),
  M('weak_pass','kick','苦手な足パス',1,{kick:1,balance:.3},'k_gate',['コーン（ペットボトル）を2本、1mはなして置く','3〜5mはなれて、苦手な足で間を通す','強さより、ねらった所に通すことを大事に'],{rec:'10本中何本通った？',unit:'本',max:10}),
  M('wall_1t','kick','壁パス ワンタッチ',2,{kick:1,iq:0.3},'k_wall',['壁へパスする','止めずにけり返す','続けて行う'],{rec:'連続で何回？',unit:'回'}),
  M('air_trap','kick','浮き球トラップ',2,{touch:1,balance:0.3},'k_air',['ボールを低く投げる','足やももで受ける','足元に止める'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('target','kick','コースねらいシュート',2,{kick:1,iq:0.3},'k_target',['左右に目印を置く','ねらう場所を決める','正確にける'],{rec:'10本中何本当てた？',unit:'本',max:10}),
  M('move_trap','kick','動きながらトラップ',2,{touch:1,iq:.4},'k_move',['壁にパスする','返ってくる間に、横へ1〜2歩動く','次に進みたい方向へボールを止める'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('long_kick','kick','ロングキック',3,{kick:1,power:0.3},'k_long',['広い安全な場所で目標を決める','足の甲で無理なくける','少しずつ距離を伸ばす'],{rec:'何m飛んだ？',unit:'m'}),
  // スピード・アジリティ
  M('dash','agi','ダッシュ',1,{speed:1,power:0.3},'a_dash',['10m先に目印を置く','すばやく走る','ゆっくり止まって休む'],{rec:'10mのタイム',unit:'秒',lower:true,dec:true}),
  M('side','agi','反復横跳び',1,{agility:1,balance:0.3},'a_side',['横に3つの目印を置く','左右へ移動する','体の向きを保つ'],{rec:'20秒で何回？',unit:'回'}),
  M('ladder','agi','ステップワーク',1,{agility:1,balance:0.3},'a_ladder',['地面にマスを作る','1マスずつ足を入れる','横向きでも進む'],{rec:'何往復できた？',unit:'回'}),
  M('stop_pita','agi','ピタッとストップ',1,{agility:1,balance:.4},'a_stop',['目印に向かって走る','近づいたら歩幅を小さくする','ひざを曲げて、ピタッと止まる（ケガの予防にもなる）'],{rec:'10回中何回ピタッと止まれた？',unit:'回',max:10}),
  M('cone_shuttle','agi','コーンタッチ往復走',2,{agility:1,speed:0.3},'a_shuttle',['コーンを5m離して置く','走ってタッチする','向きを変えて戻り休む'],{rec:'1往復のタイム',unit:'秒',lower:true,dec:true}),
  M('react','agi','反応ダッシュ',2,{agility:1,iq:0.3},'a_react',['左右に目印を置く','親に方向を言ってもらう','その方向へ走る'],{rec:'10回中何回できた？',unit:'回',max:10,pair:true}),
  // パワー
  M('jump_land','power','ジャンプ＆ピタッ',1,{power:.6,balance:1},'p_land',['両足で小さくジャンプ','ひざを軽く曲げて、やわらかく着地','そのまま2秒止まる（ひざが内側に入らないように）'],{rec:'10回中何回ピタッと止まれた？',unit:'回',max:10}),
  M('squat','power','スクワット',1,{power:1,balance:0.3},'p_squat',['足を肩の広さに開く','おしりを下げる','ゆっくり立つ'],{rec:'ていねいに何回できた？',unit:'回'}),
  M('broad_jump','power','立ち幅跳び',1,{power:1,balance:0.3},'p_jump',['両足で立つ','うでを振って前へ跳ぶ','ひざを曲げて着地する'],{rec:'何cm跳べた？',unit:'cm'}),
  M('hop','power','ケンケン',2,{power:1,balance:0.3},'p_hop',['片足で小さく跳ぶ','バランスを取って進む','3〜5回で足を交代する'],{rec:'ふらつかずに何回跳べた？',unit:'回'}),
  M('jump','power','なわとび（二重跳び）',3,{power:1,agility:0.3},'p_rope',['前跳びをする','なわを2回回す','休みながら挑戦する'],{rec:'何回できた？',unit:'回'}),
  // スタミナ
  M('run','stamina','ランニング',1,{stamina:1},'s_run',['ゆっくり走る','話せるくらいの速さを保つ','疲れたら歩く'],{rec:'何分続けた？',unit:'分'}),
  M('rope_long','stamina','なわとび（長く跳ぶ）',1,{stamina:1,agility:0.3},'p_rope',['前跳びをする','20〜30秒続ける','休んでくり返す'],{rec:'合計で何秒跳べた？',unit:'秒'}),
  M('drib_jog','stamina','のんびりドリブルラン',1,{stamina:1,dribble:.3},'s_drib',['ぐるっと回れるコースを決める','ゆっくりドリブルしながら走り続ける','つかれたら歩いてもOK'],{rec:'何分続いた？',unit:'分'}),
  M('interval','stamina','インターバル走',2,{stamina:1,speed:0.3},'s_interval',['少し速めに20秒走る','40秒歩く','無理なくくり返す'],{rec:'何セットできた？',unit:'セット'}),
  // 体幹・バランス
  M('one_leg','core','片足立ち',1,{balance:1},'b_one',['片足を上げる','前を見て10秒止まる','反対の足でも行う'],{rec:'何秒立てた？',unit:'秒'}),
  M('line_walk','core','ラインバランス歩き',1,{balance:1},'b_line',['地面に線をかく（ロープやテープでもOK）','線の上を、かかととつま先をつけて歩く','顔を上げて、まっすぐ前を見る'],{rec:'線から落ちずに何m歩けた？',unit:'m'}),
  M('core','core','プランク',1,{balance:1,power:0.3},'b_plank',['ひじとつま先をつく','体をまっすぐにして10秒保つ','休んでくり返す'],{rec:'何秒キープ？',unit:'秒'}),
  M('stretch','core','ストレッチ',1,{balance:1},'b_stretch',['軽く体を動かす','気持ちよく伸ばす','息を止めずに行う'],{rec:'何分続けた？',unit:'分'}),
  M('leg_touch','core','片足ボールタッチ',2,{balance:1,touch:.4},'b_touch',['片足で立つ','反対の足の裏で、ボールに軽くタッチ','前・横とタッチして、足を交代'],{rec:'30秒で何回タッチ？',unit:'回'}),
  M('side_plank','core','サイドプランク',2,{balance:1,power:0.3},'b_side',['横向きでひじをつく','ひざを曲げて腰を上げる','5〜10秒保ち反対側も行う'],{rec:'何秒キープ？',unit:'秒'}),
  // 頭のトレーニング
  M('note','iq','練習ノート',1,{iq:1},'i_note',['練習を思い出す','できたことを書く','次の目標を決める']),
  M('watch','iq','試合を見て学ぶ',1,{iq:1},'i_tv',['試合を見る','ボールを持たない選手を見る','まねしたい動きを見つける'],{rec:'まねしたい動きをいくつ見つけた？',unit:'個'}),
  M('image','iq','イメージトレーニング',1,{iq:1},'i_image',['プレーを決める','動きを想像する','成功する方法を考える']),
  M('quiz_rule','iq','ルールクイズ',1,{iq:1},'i_quiz',['ルールのクイズに5問答える','答えのあとに出る説明を読む','試合で「今のなんで？」が減る'],{rec:'5問中何問正解？',unit:'問',max:5,quiz:'rule'}),
  M('tag','iq','親子で鬼ごっこ',1,{iq:1,agility:.3},'i_tag',['家族と鬼ごっこをする（何人でもOK）','にげるときは、鬼がどっちから来るかをよく見る','鬼になったら、だれなら追いつけそうか考える'],{pair:true}),
  M('quiz_look','iq','見る力クイズ',2,{iq:1},'i_look',['グラウンドの図を、少しの時間だけ見る','図が消えたら、相手や味方の場所を答える','ボールだけでなく、まわりを見るくせをつけよう'],{rec:'5問中何問正解？',unit:'問',max:5,quiz:'look'}),
  M('read_1v1','iq','見て決める1対1',2,{iq:1,dribble:.3},'i_read',['家族に守備役をしてもらい、ドリブルで向かう','相手が取りに来たら、かわす。来なければ、そのまま前へ運ぶ','うまくいかなくてもOK。「なぜそうしたか」を言えたら合格'],{pair:true}),
  // 試合・チーム
  M('game','game','試合・ミニゲーム',1,{iq:1,stamina:0.3},'g_game',['目標を決める','試合で挑戦する','できたことを思い出す']),
  M('team','game','チーム練習',1,{iq:1,touch:0.3},'g_team',['コーチの話を聞く','仲間と練習する','覚えたことをふり返る']),
  // ディフェンス
  M('df_step','df','守備のサイドステップ',1,{agility:1,balance:0.3},'a_side',['ひざを曲げる','足を交差させず横へ動く','反対方向へ動く'],{rec:'30秒で何往復？',unit:'回'}),
  M('df_close','df','寄せてストップ',1,{agility:1,iq:0.3},'a_react',['コーンを置く','コーンへ走る','手前で減速して守備の姿勢になる'],{rec:'10回中何回できた？',unit:'回',max:10}),
  M('df_cover','df','守備の位置どりを考える',1,{iq:1},'i_image',['ゴールと相手の目印を置く','その間に立つ','相手の位置を変えて考える'],{rec:'何回できた？',unit:'回'}),
  M('df_tackle','df','ボールカット',2,{iq:1,touch:0.3},'d_cut',['親にボールを転がしてもらう','進む道を見る','途中に入って止める'],{rec:'10回中何回できた？',unit:'回',max:10,pair:true}),
  M('df_1v1','df','1対1でゴールを守る',2,{iq:1,agility:0.3},'c_1v1',['親と小さなゴールを作る','ゆっくり相手についていく','体をぶつけずに守る'],{rec:'10回中何回できた？',unit:'回',max:10,pair:true}),
];

/* ===== 図解イラスト（自分のキャラの色で描く・詳しい画面ではボールが動く） ===== */
function diag(k,u,anim){
  u=u||('d'+(UID++));
  const C0=(typeof S!=='undefined'&&S&&S.c)?norm(S.c):norm({});
  const sk=C0.skin, jer=C0.color, j2=C0.color2, hair=C0.hairColor, boot=C0.bootCol==='#2d2d35'?'#1d1d26':C0.bootCol;
  const OL='#1a1020', Y='#ffd84a', W='#ffffff';
  let mp=null; // ボールが動く道すじ
  const defs=`<defs>
    <marker id="${u}w" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${W}"/></marker>
    <marker id="${u}y" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${Y}"/></marker>
    <pattern id="${u}g" width="32" height="100" patternUnits="userSpaceOnUse"><rect width="16" height="100" fill="#2f8a47"/><rect x="16" width="16" height="100" fill="#2a7c40"/></pattern>
    <radialGradient id="${u}b" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9d1e2"/></radialGradient>
    <radialGradient id="${u}v" cx="50%" cy="45%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
    <linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2f5e"/><stop offset="1" stop-color="#0f1a38"/></linearGradient></defs>`;
  // 矢印：ボール＝黄色（太い・ふち取り）、人＝白の点線
  const ar=(d,c,dash,both)=>{if(c==='y'&&!mp)mp=d;
    return (c==='y'?`<path d="${d}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="5" stroke-linecap="round"/>`:'')+
      `<path d="${d}" fill="none" stroke="${c==='y'?Y:W}" stroke-width="${c==='y'?3:2.4}" ${dash||c!=='y'?'stroke-dasharray="5 4"':''} stroke-linecap="round" marker-end="url(#${u}${c})" ${both?`marker-start="url(#${u}${c})"`:''}/>`};
  const ball=(x,y,r=5)=>`<g transform="translate(${x} ${y})"><ellipse cx="1" cy="${r*.9}" rx="${r*.9}" ry="${r*.3}" fill="#000" opacity=".25"/><circle r="${r}" fill="url(#${u}b)" stroke="#1a1a22" stroke-width="1"/><path d="M0 ${-r*.42} l${r*.4} ${r*.29} -${r*.15} ${r*.47} h-${r*.5} l-${r*.15} -${r*.47}z" fill="#1a1a22"/><path d="M${-r*.95} ${-r*.1} l${r*.3} ${r*.05} M${r*.95} ${-r*.1} l-${r*.3} ${r*.05} M${-r*.5} ${r*.85} l${r*.15} -${r*.3} M${r*.5} ${r*.85} l-${r*.15} -${r*.3}" stroke="#1a1a22" stroke-width="${r*.22}" stroke-linecap="round"/></g>`;
  const cone=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="5" rx="7" ry="2.6" fill="#000" opacity=".3"/><path d="M-6.5 4 L-1.6 -9 Q0 -11 1.6 -9 L6.5 4 Q0 6.5 -6.5 4Z" fill="#ff8a1a" stroke="#7a3300" stroke-width="1"/><path d="M-4 -2.5 Q0 -1 4 -2.5 L4.9 0 Q0 1.8 -4.9 0Z" fill="#fff"/><path d="M-1 -8 L-3.5 3" stroke="#ffd2a0" stroke-width="1.2" stroke-linecap="round"/></g>`;
  // 上から見た選手（自分のキャラの色）
  const pl=(x,y,c)=>`<g transform="translate(${x} ${y})"><ellipse cy="2" rx="10" ry="6.5" fill="#000" opacity=".25"/><ellipse rx="10" ry="6" fill="${c||jer}" stroke="${OL}" stroke-width="1.4"/><path d="M-10 0 h20" stroke="${j2}" stroke-width="1.5" opacity=".8"/><circle r="5.6" fill="${hair}" stroke="${OL}" stroke-width="1.4"/><path d="M-3 -2 Q0 -4 3 -2" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" fill="none"/></g>`;
  const num=(x,y,n)=>`<g transform="translate(${x} ${y})"><circle r="6.5" fill="#f3dc8f" stroke="#7a5a10" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1c1405" font-family="sans-serif">${n}</text></g>`;
  const lbl=(x,y,t,c)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="9" font-weight="900" fill="${c||W}" stroke="rgba(0,0,0,.55)" stroke-width="2.4" paint-order="stroke" font-family="sans-serif">${t}</text>`;
  const field=`<rect width="160" height="100" rx="10" fill="url(#${u}g)"/><rect x="4" y="4" width="152" height="92" rx="7" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><rect width="160" height="100" rx="10" fill="url(#${u}v)"/>`;
  const dark=`<rect width="160" height="100" rx="10" fill="url(#${u}d)"/><path d="M0 90 H160 V100 H0Z" fill="#2a7c40"/><path d="M0 90 H160" stroke="#3f9e58" stroke-width="2"/>`;
  const room=`<rect width="160" height="100" rx="10" fill="url(#${u}d)"/><path d="M0 90 H160 V100 H0Z" fill="#6b4f3a"/><rect x="34" y="86" width="92" height="6" rx="2" fill="#8a5a9a"/>`;
  // 上から見たスパイク（ひも・ポイント付き）
  const shoe=(x,y,r,flip)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) ${flip?'scale(-1 1)':''}"><path d="M0 -17 C9 -17 9 2 7 11 C6 17 -6 17 -7 11 C-9 2 -9 -17 0 -17Z" fill="${boot}" stroke="${OL}" stroke-width="1.4"/><path d="M-7 -2 C-3 0 3 0 7 -2" stroke="${j2}" stroke-width="2"/><path d="M-3 -12 h6 M-3.5 -8 h7 M-3.5 -4 h7" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></g>`;
  const feet=shoe(60,74,-6)+shoe(100,74,6,1);
  // 横から見た選手（太い手足・ユニフォームの色）
  const line=(d,col,w)=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w+2.6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const FIG=f=>{let g='';
    f.l.forEach(d=>g+=line(d,sk,6.5));
    (f.sh||[]).forEach(([x,y,r])=>g+=`<ellipse cx="${x}" cy="${y}" rx="6" ry="3.4" transform="rotate(${r||0} ${x} ${y})" fill="${boot}" stroke="${OL}" stroke-width="1.4"/>`);
    (f.sp||[]).forEach(d=>g+=line(d,C0.pants,8));
    g+=line(f.t,jer,12);
    f.a.forEach(d=>g+=line(d,sk,5.5));
    const [hx,hy]=f.h;
    g+=`<circle cx="${hx}" cy="${hy}" r="7.6" fill="${sk}" stroke="${OL}" stroke-width="1.6"/><path d="M${hx-7.8} ${hy-.5} C${hx-8} ${hy-11} ${hx+8} ${hy-11} ${hx+7.8} ${hy-.5} C${hx+5} ${hy-4} ${hx-5} ${hy-4} ${hx-7.8} ${hy-.5}Z" fill="${hair}" stroke="${OL}" stroke-width="1.2"/><circle cx="${hx+(f.e||3)}" cy="${hy+1}" r="1.2" fill="${OL}"/>`;
    return g};
  const fig={
    kick:{h:[70,30],t:'M71 39 L74 58',sp:['M74 58 L73 63','M74 58 L79 62'],a:['M72 44 L60 52','M72 44 L86 48'],l:['M74 60 L70 87','M74 60 L88 70 L96 66'],sh:[[71,89],[99,66,-20]]},
    thigh:{h:[70,30],t:'M71 39 L74 58',sp:['M74 58 L73 63','M74 58 L80 60'],a:['M72 44 L61 53','M72 44 L84 53'],l:['M74 60 L71 87','M74 60 L90 59 L90 76'],sh:[[72,89],[92,78]]},
    head:{h:[76,32],e:2,t:'M76 41 L76 60',sp:['M76 60 L73 65','M76 60 L79 65'],a:['M76 46 L63 52','M76 46 L89 52'],l:['M76 62 L71 87','M76 62 L81 87'],sh:[[70,89],[83,89]]},
    walk:{h:[68,30],t:'M69 39 L72 58',sp:['M72 58 L69 63','M72 58 L78 62'],a:['M70 44 L59 52','M70 44 L83 49'],l:['M72 60 L63 86','M72 60 L86 70 L94 66'],sh:[[62,88],[97,66,-20]]},
    plank:{h:[40,58],t:'M48 63 L98 73',sp:['M96 72 L104 75'],a:['M50 65 L50 84 L62 84'],l:['M104 75 L126 84'],sh:[[129,86]]},
    side:{h:[40,48],t:'M47 55 L96 72',sp:['M94 71 L102 75'],a:['M48 57 L48 86','M53 58 L53 34'],l:['M102 75 L126 86'],sh:[[129,88]]},
    squat:{h:[74,34],t:'M74 43 L70 60',sp:['M70 60 L78 63'],a:['M73 49 L96 53'],l:['M76 63 L89 66 L85 86'],sh:[[87,89]]},
    jump:{h:[60,22],t:'M60 31 L61 49',sp:['M61 49 L57 54','M61 49 L66 54'],a:['M60 35 L49 22','M60 35 L72 23'],l:['M58 53 L53 68','M64 53 L69 68'],sh:[[52,70],[71,70]]},
    one:{h:[80,24],t:'M80 33 L80 54',sp:['M80 54 L77 59','M80 54 L84 59'],a:['M80 39 L60 41','M80 39 L100 41'],l:['M78 59 L79 86','M84 59 L92 69 L86 78'],sh:[[79,89],[84,80]]},
    stretch:{h:[98,58],t:'M62 82 L92 65',sp:['M60 84 L70 84'],a:['M88 68 L114 82'],l:['M70 85 L122 86'],sh:[[125,85,90]]},
    run:{h:[78,28],t:'M78 37 L76 56',sp:['M76 56 L80 61','M76 56 L71 61'],a:['M77 42 L66 52','M77 42 L90 48'],l:['M80 61 L88 72 L86 86','M71 61 L64 70 L55 72'],sh:[[87,89],[52,72,-30]]},
    rope:{h:[80,24],t:'M80 33 L80 52',sp:['M80 52 L77 57','M80 52 L83 57'],a:['M80 38 L68 50','M80 38 L92 50'],l:['M77 57 L76 76','M83 57 L84 76'],sh:[[75,79],[85,79]]},
  };
  let g='';
  switch(k){
    case 'f_roll': g=field+feet+ar('M80 26 L80 58','y',0,1)+ball(80,44,8)+num(100,30,1)+num(100,58,2)+lbl(80,12,'足の裏で 前後にコロコロ',Y); break;
    case 'f_tap': g=field+feet+ball(80,46,9)+ar('M62 54 L72 47','w')+ar('M98 54 L88 47','w')+num(52,46,1)+num(108,46,2)+lbl(80,14,'右・左・右・左と 交互にタッチ',Y); break;
    case 'f_lr': g=field+feet+ar('M64 40 L96 40','y',0,1)+ball(80,40,8)+num(48,40,1)+num(112,40,2)+lbl(80,14,'インサイドで 左右に パス交換',Y); break;
    case 'f_inout': g=field+feet+ar('M88 36 L114 36','y',0,1)+ball(100,36,7)+lbl(80,14,'片足の イン ⇄ アウト',Y)+lbl(88,54,'イン')+lbl(118,54,'アウト'); break;
    case 'f_l': g=field+feet+ar('M100 30 L100 52 L66 52','y')+ball(100,30,7)+num(112,40,1)+num(82,64,2)+lbl(80,14,'①足裏で引く → ②横へ',Y); break;
    case 'f_v': g=field+feet+ar('M100 26 L100 50 L126 24','y')+ball(100,26,7)+num(90,40,1)+num(124,42,2)+lbl(70,14,'①引いて ②ななめ前へ',Y); break;
    case 'f_sc': g=field+feet+ar('M98 62 C90 54 64 46 64 30 C64 12 106 10 118 36','w',1)+ar('M80 40 L40 26','y')+ball(80,40,8)+num(132,30,1)+num(48,40,2)+lbl(80,94,'①内から外へ足を回す ②反対へ運ぶ',Y); break;
    case 'f_so': g=field+feet+ar('M102 60 C116 30 76 18 66 34','w',1)+ar('M86 44 L130 54','y')+ball(80,40,8)+num(114,24,1)+num(142,62,2)+lbl(80,94,'①外から内へまたぐ ②逆へ運ぶ',Y); break;
    case 'f_cr': g=field+feet+ar('M100 40 C96 66 60 66 38 48','y')+ball(100,40,7)+num(116,30,1)+num(70,72,2)+lbl(124,22,'けるふり',Y)+lbl(70,94,'軸足のうしろを通す',Y); break;
    case 'f_dt': g=field+feet+ar('M98 34 L66 34 L66 10','y')+ball(98,34,7)+num(84,24,1)+num(56,18,2)+lbl(108,94,'右イン→左イン',Y); break;
    case 'f_el': g=field+feet+ar('M104 34 L128 28 C118 16 92 12 70 22','y')+ball(100,34,7)+num(128,40,1)+num(82,12,2)+lbl(80,94,'①外へ ②すぐ内へ',Y); break;
    case 'c_zig': g=field+[36,56,76,96,116,136].map(x=>cone(x,52)).join('')+ar('M24 50 C30 30 40 30 46 50 C52 70 60 70 66 50 C72 30 80 30 86 50 C92 70 100 70 106 50 C112 30 120 30 126 50 C132 70 142 70 148 56','y')+pl(14,50)+ball(24,50,4)+num(46,26,1)+num(146,74,2)+lbl(80,94,'コーンの間を ジグザグに',Y); break;
    case 'c_8': g=field+cone(56,52)+cone(104,52)+ar('M56 32 C34 32 34 70 56 70 C78 70 82 32 104 32 C126 32 126 70 104 70 C82 70 78 32 58 32','y')+pl(30,24)+ball(56,32,4)+lbl(80,94,'8の字を えがく',Y); break;
    case 'c_line': g=field+cone(22,38)+cone(22,64)+cone(140,38)+cone(140,64)+ar('M34 52 L130 52','y')+pl(12,52)+ball(28,52,4)+'<path d="M22 46 V58 M140 46 V58" stroke="#fff" stroke-width="2"/>'+lbl(80,40,'10m',W)+lbl(22,86,'スタート')+lbl(140,86,'ゴール'); break;
    case 'c_stop': g=field+[52,92,132].map(x=>cone(x,30)).join('')+ar('M26 62 L48 62','y')+ar('M60 62 L88 62','y')+ar('M100 62 L136 62','y')+pl(14,62)+ball(24,62,4)+lbl(54,80,'ピタッ',Y)+lbl(94,80,'ピタッ',Y)+lbl(80,94,'止まる → すぐダッシュ'); break;
    case 'c_turn': g=field+cone(130,52)+ar('M28 44 L116 44 C134 44 134 60 116 60 L30 60','y')+pl(16,44)+ball(26,44,4)+num(70,34,1)+num(140,52,2)+num(70,72,3)+lbl(80,94,'行って ターンして 戻る',Y); break;
    case 'c_1v1': g=field+`<g transform="translate(88 50)"><ellipse cy="14" rx="15" ry="4" fill="#000" opacity=".3"/><path d="M-13 12 L-3 -14 Q0 -18 3 -14 L13 12 Q0 16 -13 12Z" fill="#ff8a1a" stroke="#7a3300"/><path d="M-8 -1 Q0 2 8 -1 L10 4 Q0 7 -10 4Z" fill="#fff"/></g>`+ar('M32 52 L66 52 C74 52 72 24 92 24 L140 26','y')+pl(22,52)+ball(30,52,4)+lbl(88,80,'あいて役')+num(66,62,1)+num(120,16,2); break;
    case 'l_foot': g=dark+FIG(fig.kick)+ar('M99 60 L99 38','y',0,1)+ball(99,34,6)+lbl(128,28,'足の甲で',Y)+lbl(128,40,'インステップ',Y); break;
    case 'l_bounce': g=dark+FIG(fig.kick)+ar('M96 62 L104 88 L108 46','y')+ball(108,40,6)+num(92,80,1)+num(120,60,2)+lbl(132,20,'1回バウンド',Y); break;
    case 'l_thigh': g=dark+FIG(fig.thigh)+ar('M91 52 L91 30','y',0,1)+ball(91,26,6)+lbl(122,52,'もも',Y); break;
    case 'l_head': g=dark+FIG(fig.head)+ar('M76 20 L76 6','y',0,1)+ball(76,14,6)+lbl(108,20,'おでこ',Y); break;
    case 'l_walk': g=dark+FIG(fig.walk)+ar('M97 60 L97 40','y',0,1)+ball(97,36,6)+ar('M30 96 L140 96','w')+lbl(128,84,'前へ進む',W); break;
    case 'k_wall': g=field+`<rect x="142" y="8" width="12" height="84" rx="2" fill="#b9c3d6" stroke="#5b6680"/><path d="M142 20 h12 M142 36 h12 M142 52 h12 M142 68 h12 M142 84 h12" stroke="#8a95ab"/>`+ar('M44 46 L138 38','y')+ar('M138 60 L46 56','y',1)+pl(30,52)+ball(40,52,4)+num(90,32,1)+num(90,68,2)+lbl(70,92,'①ける ②止める',Y); break;
    case 'k_trap': g=field+ar('M142 28 L52 50','y')+ar('M54 58 L124 80','y')+pl(40,52)+ball(48,52,4)+num(100,30,1)+num(44,72,2)+num(108,84,3)+lbl(36,30,'止めて',Y)+lbl(130,62,'けりだす',Y); break;
    case 'k_air': g=dark+FIG(fig.thigh)+ar('M146 6 C126 -2 104 8 94 26','y')+ball(91,44,6)+lbl(130,28,'高いボールを',Y)+lbl(130,40,'やさしく止める',Y); break;
    case 'k_goal': g=field+`<rect x="128" y="20" width="24" height="60" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="3"/><path d="M134 20 V80 M140 20 V80 M146 20 V80 M128 32 H152 M128 44 H152 M128 56 H152 M128 68 H152" stroke="rgba(255,255,255,.35)"/>`+ar('M54 52 L124 44','y')+pl(36,52)+ball(48,52,4)+lbl(80,92,'インステップで シュート',Y); break;
    case 'k_target': g=field+`<rect x="128" y="20" width="24" height="60" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="3"/>`+[[134,27],[146,27],[134,73],[146,73]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#ff4d4d" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="1.6" fill="#ff4d4d"/>`).join('')+ar('M54 50 L128 30','y')+ar('M54 54 L128 70','y',1)+pl(36,52)+ball(48,52,4)+lbl(80,94,'四すみを ねらう',Y); break;
    case 'k_long': g=field+ar('M30 72 C62 -4 112 -4 146 68','y')+pl(16,72)+ball(26,72,4)+lbl(84,92,'遠くへ高く！',Y); break;
    case 'a_dash': g=field+'<path d="M24 8 V92 M140 8 V92" stroke="#fff" stroke-width="3"/>'+ar('M30 52 L134 52','w')+pl(16,52)+lbl(24,98,'スタート')+lbl(140,98,'ゴール')+lbl(82,44,'全力ダッシュ',Y); break;
    case 'a_side': g=field+'<path d="M40 12 V88 M80 12 V88 M120 12 V88" stroke="#fff" stroke-width="3"/>'+ar('M46 66 L114 66','w',0,1)+pl(80,46)+lbl(60,28,'1m')+lbl(100,28,'1m')+num(30,66,1)+num(130,66,2)+lbl(80,94,'線を またいで 左右に',Y); break;
    case 'a_ladder': g=field+'<rect x="16" y="38" width="128" height="26" fill="none" stroke="#ffd84a" stroke-width="2.6"/>'+[37,58,80,101,122].map(x=>`<path d="M${x} 38V64" stroke="#ffd84a" stroke-width="2.6"/>`).join('')+[26,47,69,90,111,133].map((x,i)=>`<ellipse cx="${x+(i%2?3:-3)}" cy="${i%2?57:45}" rx="3.2" ry="5" fill="#fff" stroke="${OL}" stroke-width=".8"/>`).join('')+ar('M16 78 L144 78','w')+lbl(80,94,'1マスに1歩ずつ すばやく',Y)+lbl(80,26,'地面にかいたマス'); break;
    case 'a_react': g=field+ar('M92 50 L132 50','w')+ar('M68 50 L28 50','w')+ar('M80 38 L80 12','w')+ar('M80 62 L80 88','w')+pl(80,50)+`<g transform="translate(118 22)"><circle r="10" fill="#ffd84a" stroke="#7a5a10"/><text y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#1c1405">!</text></g>`+lbl(32,24,'合図で',Y)+lbl(32,36,'ダッシュ',Y); break;
    case 'a_shuttle': g=field+[22,62,102,142].map(x=>cone(x,26)).join('')+ar('M28 54 L58 54','w')+ar('M58 62 L28 62','w')+ar('M28 72 L98 72','w')+pl(16,62)+num(44,44,1)+num(44,84,2)+num(84,84,3)+lbl(80,98,'タッチして 往復'); break;
    case 'p_rope': g=room+FIG(fig.rope)+`<ellipse cx="80" cy="50" rx="17" ry="40" fill="none" stroke="${Y}" stroke-width="2.2" stroke-dasharray="5 3"/>`+lbl(124,30,'リズムよく',Y); break;
    case 'p_squat': g=room+FIG(fig.squat)+ar('M120 30 L120 78','w',0,1)+lbl(136,56,'上下',Y)+lbl(44,30,'いすに座る',Y)+lbl(44,42,'ように',Y); break;
    case 'p_jump': g=dark+FIG(fig.jump)+ar('M74 80 C92 40 112 40 128 80','w')+'<path d="M44 90 H70 M118 90 H144" stroke="#ffd84a" stroke-width="3"/>'+lbl(56,98,'ふみきり')+lbl(130,98,'着地'); break;
    case 'p_hop': g=dark+FIG(fig.one)+ar('M102 80 C112 60 124 60 136 80','w')+ar('M136 80 C142 66 150 66 156 80','w')+lbl(40,30,'片足で',Y)+lbl(40,42,'ケンケン',Y); break;
    case 's_run': g=`<rect width="160" height="100" rx="10" fill="url(#${u}g)"/><rect x="16" y="16" width="128" height="68" rx="34" fill="none" stroke="#c9634a" stroke-width="12"/><rect x="16" y="16" width="128" height="68" rx="34" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/>`+ar('M92 16 L124 18','w')+pl(80,16)+lbl(80,54,'話せるくらいの',Y)+lbl(80,66,'ペースで15分',Y); break;
    case 's_interval': g=`<rect width="160" height="100" rx="10" fill="url(#${u}g)"/><path d="M50 16 H110 A34 34 0 0 1 110 84 H50 A34 34 0 0 1 50 16Z" fill="none" stroke="#c9634a" stroke-width="12"/><path d="M50 16 H110" stroke="#ffd84a" stroke-width="5"/><path d="M110 84 H50" stroke="#ffd84a" stroke-width="5"/>`+lbl(80,40,'少し速く20秒',Y)+lbl(80,64,'歩いて40秒')+lbl(80,52,'⇅ くり返す'); break;
    case 'b_plank': g=room+FIG(fig.plank)+'<path d="M40 50 L126 72" stroke="#ffd84a" stroke-width="1.6" stroke-dasharray="4 3"/>'+lbl(84,40,'頭からかかとまで まっすぐ',Y); break;
    case 'b_side': g=room+FIG(fig.side)+lbl(104,40,'横向きで',Y)+lbl(104,52,'体を一直線に',Y); break;
    case 'b_one': g=room+FIG(fig.one)+lbl(124,64,'片足で',Y)+lbl(124,76,'ぐらぐらしない',Y); break;
    case 'b_stretch': g=room+FIG(fig.stretch)+ar('M102 48 L120 66','y')+lbl(40,40,'ゆっくり',Y)+lbl(40,52,'20秒のばす',Y); break;
    case 'i_note': g=`<rect width="160" height="100" rx="10" fill="#f2e8d0"/><rect x="40" y="12" width="70" height="80" rx="4" fill="#fffdf6" stroke="#b9a77a" stroke-width="1.5"/><path d="M48 28H102M48 40H102M48 52H98M48 64H92M48 76H96" stroke="#c9d4e8" stroke-width="2"/>`+lbl(70,26,'できたこと','#2b59c3')+`<path d="M108 82 L134 40 L142 45 L116 87Z" fill="#ffd84a" stroke="#7a5a00" stroke-width="1.2"/><path d="M116 87 L112 92 L108 82Z" fill="#3a2a10"/>`; break;
    case 'i_tv': g=`<rect width="160" height="100" rx="10" fill="#2a2140"/><rect x="28" y="12" width="104" height="66" rx="8" fill="#0a1124" stroke="#9aa7bd" stroke-width="3"/><rect x="34" y="18" width="92" height="54" fill="url(#${u}g)"/><path d="M80 18V72" stroke="rgba(255,255,255,.5)"/><circle cx="80" cy="45" r="9" fill="none" stroke="rgba(255,255,255,.5)"/>`+pl(58,36)+pl(100,56,'#e63946')+ball(78,48,3)+'<path d="M66 78 L58 92 M94 78 L102 92" stroke="#9aa7bd" stroke-width="3"/>'+lbl(80,98,'1人の選手を 目で追う',Y); break;
    case 'i_image': g=dark+`<g transform="translate(52 62)"><circle r="18" fill="${sk}" stroke="${OL}" stroke-width="1.6"/><path d="M-18 -2 C-18 -24 18 -24 18 -2 C12 -9 -12 -9 -18 -2Z" fill="${hair}" stroke="${OL}" stroke-width="1.2"/><path d="M-8 4 q3 -3 6 0 M2 4 q3 -3 6 0" stroke="${OL}" stroke-width="1.6" fill="none"/></g><circle cx="80" cy="40" r="3.5" fill="#fff" opacity=".7"/><circle cx="90" cy="30" r="5" fill="#fff" opacity=".85"/><ellipse cx="122" cy="26" rx="30" ry="20" fill="#fff"/><g transform="translate(108 20)">${'<path d="M0 10 L20 10" stroke="#2f8a47" stroke-width="6"/>'}</g>`+ball(116,24,6)+`<path d="M126 20 L138 14" stroke="#ffd84a" stroke-width="2"/>`+lbl(110,94,'ゴールを決める自分を想像',Y); break;
    case 'f_side': g=field+feet+ar('M56 40 L104 40','y',0,1)+ball(80,40,8)+num(46,26,1)+num(114,26,2)+lbl(80,14,'足の裏で 横へコロッ',Y); break;
    case 'c_weak': g=field+cone(140,52)+ar('M28 46 L128 46 C142 46 142 60 128 60 L30 60','y')+pl(16,46)+ball(26,46,4)+lbl(70,34,'苦手な足だけ',Y)+lbl(80,92,'イン・アウトで 行って戻る',Y); break;
    case 'c_look': g=field+cone(36,22)+cone(124,22)+cone(80,90)+ar('M40 64 L120 64','y')+pl(30,64)+ball(40,64,4)+'<path d="M30 58 L36 30 M30 58 L118 28" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 3"/>'+num(22,14,1)+num(138,14,2)+num(98,88,3)+lbl(80,48,'顔を上げて 目印を見る',Y); break;
    case 'k_gate': g=field+cone(118,36)+cone(118,68)+ar('M54 52 L140 52','y')+pl(36,52)+ball(48,52,4)+lbl(118,92,'間を通す',Y)+lbl(40,30,'苦手な足で',Y); break;
    case 'k_move': g=field+`<rect x="142" y="8" width="12" height="84" rx="2" fill="#b9c3d6" stroke="#5b6680"/>`+ar('M44 34 L138 34','y')+ar('M138 44 L62 66','y')+ar('M32 44 L32 62','w')+pl(30,34)+ball(40,34,4)+num(90,24,1)+num(18,54,2)+num(100,66,3)+lbl(84,93,'動いて 次の方向へ止める',Y); break;
    case 'a_stop': g=field+'<path d="M132 10 V90" stroke="#fff" stroke-width="3"/>'+[[24,4.4,7],[50,4,6.4],[72,3.6,5.8],[90,3.2,5.2],[104,3,4.8],[115,2.8,4.4],[124,2.6,4]].map(([x,rx,ry],i)=>`<ellipse cx="${x}" cy="${i%2?58:46}" rx="${ry}" ry="${rx}" fill="#fff" stroke="${OL}" stroke-width=".8"/>`).join('')+lbl(64,26,'だんだん 小さい歩幅',Y)+lbl(132,98,'ピタッ',Y); break;
    case 'p_land': g=dark+FIG(fig.squat)+ar('M118 12 L118 52','w')+'<path d="M58 90 H112" stroke="#ffd84a" stroke-width="3"/>'+lbl(134,66,'やわらかく',Y)+lbl(134,78,'着地',Y)+lbl(34,26,'2秒',Y)+lbl(34,38,'ピタッ',Y); break;
    case 's_drib': g=`<rect width="160" height="100" rx="10" fill="url(#${u}g)"/><rect x="16" y="16" width="128" height="68" rx="34" fill="none" stroke="#c9634a" stroke-width="12"/><rect x="16" y="16" width="128" height="68" rx="34" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/>`+ar('M94 16 L124 18','y')+pl(76,16)+ball(88,16,4)+lbl(80,54,'ゆっくり ドリブルで',Y)+lbl(80,66,'走り続ける',Y); break;
    case 'b_line': g=field+'<path d="M16 52 H144" stroke="#fff" stroke-width="4"/>'+[30,48,66,84,102,120].map(x=>`<ellipse cx="${x}" cy="52" rx="7" ry="3.4" fill="#ffd84a" stroke="${OL}" stroke-width=".8"/>`).join('')+ar('M20 70 L140 70','w')+lbl(80,32,'線の上を まっすぐ歩く',Y)+lbl(80,90,'顔を上げて'); break;
    case 'b_touch': g=room+FIG(fig.one)+ball(104,80,6)+ar('M88 70 L98 76','y')+lbl(130,30,'片足で立って',Y)+lbl(130,42,'足裏でタッチ',Y); break;
    case 'd_cut': g=field+pl(20,26,'#e63946')+ar('M30 28 L140 78','y')+ball(30,28,4)+ar('M104 24 L90 50','w')+pl(108,16)+num(60,30,1)+num(78,58,2)+lbl(112,92,'道を読んで 前に入る',Y)+lbl(26,46,'家族'); break;
    case 'i_quiz': g=`<rect width="160" height="100" rx="10" fill="url(#${u}d)"/><rect x="26" y="12" width="108" height="52" rx="8" fill="#fffdf6" stroke="#b9a77a" stroke-width="1.5"/><text x="80" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#1c2f5e" font-family="sans-serif">Q. ボールが半分</text><text x="80" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#1c2f5e" font-family="sans-serif">こえたらゴール？</text><g font-size="14" font-weight="900" font-family="sans-serif" text-anchor="middle"><rect x="34" y="72" width="40" height="20" rx="6" fill="#2b59c3"/><text x="54" y="87" fill="#fff">⭕</text><rect x="86" y="72" width="40" height="20" rx="6" fill="#e63946"/><text x="106" y="87" fill="#fff">❌</text></g>`; break;
    case 'i_look': g=field+pl(46,56)+ball(54,60,3.5)+pl(92,30,'#e63946')+pl(110,70,'#e63946')+pl(86,78)+pl(126,40)+`<g transform="translate(30 22)"><ellipse rx="14" ry="8" fill="#fff" stroke="${OL}" stroke-width="1.4"/><circle r="5" fill="#2b59c3"/><circle r="2" fill="#0a0f1e"/></g>`+lbl(92,96,'少しだけ見て 答える',Y); break;
    case 'i_tag': g=field+pl(98,46,'#e63946')+pl(56,54)+ar('M90 48 L66 52','w')+ar('M50 50 L22 28','w')+lbl(104,30,'鬼',W)+lbl(80,94,'鬼をよく見て にげる方向を決める',Y); break;
    case 'i_read': g=field+pl(26,52)+ball(36,52,4)+pl(96,52,'#e63946')+ar('M44 50 C62 50 70 22 132 22','y')+ar('M44 56 L86 56','y',1)+lbl(98,72,'守備役')+lbl(104,12,'来たら かわす',Y)+lbl(60,92,'来なければ 前へ',Y); break;
    case 'g_game': g=field+'<rect x="4" y="36" width="8" height="28" fill="#fff"/><rect x="148" y="36" width="8" height="28" fill="#fff"/><path d="M80 4V96" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><circle cx="80" cy="50" r="13" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>'+[[40,28],[48,66],[68,46]].map(([x,y])=>pl(x,y)).join('')+[[110,32],[100,66],[126,50]].map(([x,y])=>pl(x,y,'#e63946')).join('')+ball(84,52,4); break;
    case 'g_team': g=field+[[36,28],[36,72],[80,50],[124,28],[124,72]].map(([x,y])=>pl(x,y)).join('')+ar('M44 32 L72 46','y')+ar('M88 46 L116 32','y')+cone(146,50)+lbl(80,96,'声をかけ合って パス',Y); break;
  }
  if(anim&&mp) g+=`<g>${ball(0,0,4.6)}<animateMotion dur="${k.startsWith('l_')?'1.2s':'3s'}" repeatCount="indefinite" path="${mp}"/></g>`;
  return `<svg viewBox="0 0 160 100" class="diag">${defs}${g}</svg>`;
}

/* ===== サッカーの 能力（スポーツ科学の 体力要素で 分類） ===== */
const CATS=[{id:'phy',name:'フィジカル'},{id:'tec',name:'テクニック'},{id:'iq',name:'インテリジェンス'},{id:'game',name:'試合'}];
const SPORT = {
  stats: [
    {id:'speed',  name:'スピード',   g:'phy'},
    {id:'agility',name:'アジリティ', g:'phy'},
    {id:'power',  name:'パワー',     g:'phy'},
    {id:'stamina',name:'スタミナ',   g:'phy'},
    {id:'balance',name:'バランス',   g:'phy'},
    {id:'touch',  name:'ボールタッチ',g:'tec'},
    {id:'dribble',name:'ドリブル',   g:'tec'},
    {id:'kick',   name:'キック',     g:'tec'},
    {id:'iq',     name:'判断力',     g:'iq'},
  ],
  menus: MENUS,
};
const menuOf=id=>SPORT.menus.find(x=>x.id===id);
const statName=id=>(SPORT.stats.find(x=>x.id===id)||{}).name;
const freshStats=()=>Object.fromEntries(SPORT.stats.map(x=>[x.id,0]));
/* のびどき（スキャモンの発育曲線・ゴールデンエイジ）：年齢で 伸びやすい能力が ちがう */
function boostStats(){const a=(S&&S.c&&S.c.age)||10;return a<=12?['touch','dribble','agility','balance']:a<=15?['stamina','speed','kick']:['power','stamina']}

/* ===== 職業（ドラクエの 転職） ===== */
const JOBS=[
  {id:'none',name:'見習い',        short:'—',  stats:[]},
  {id:'fw',  name:'フォワード',    short:'FW', stats:['kick','power','speed']},
  {id:'mf',  name:'ミッドフィルダー',short:'MF', stats:['iq','kick','stamina']},
  {id:'df',  name:'ディフェンダー',short:'DF', stats:['balance','power','stamina']},
  {id:'gk',  name:'ゴールキーパー',short:'GK', stats:['agility','power','balance']},
  {id:'st',  name:'ストライカー',  short:'ST', up:1, stats:['kick','power','speed'],    how:'キック60・パワー55',            ok:s=>rt(s,'kick')>=60&&rt(s,'power')>=55},
  {id:'wg',  name:'ウイング',      short:'WG', up:1, stats:['speed','dribble','agility'],how:'スピード60・ドリブル60',        ok:s=>rt(s,'speed')>=60&&rt(s,'dribble')>=60},
  {id:'fan', name:'ファンタジスタ',short:'FAN',up:1, stats:['touch','dribble','iq'],    how:'ボールタッチ65・ドリブル65・判断力55', ok:s=>rt(s,'touch')>=65&&rt(s,'dribble')>=65&&rt(s,'iq')>=55},
  {id:'cm',  name:'司令塔',        short:'CM', up:1, stats:['iq','kick','touch'],       how:'判断力65・キック60',            ok:s=>rt(s,'iq')>=65&&rt(s,'kick')>=60},
  {id:'dm',  name:'ボランチ',      short:'DM', up:1, stats:['stamina','iq','balance'],  how:'スタミナ60・判断力55・バランス55',ok:s=>rt(s,'stamina')>=60&&rt(s,'iq')>=55&&rt(s,'balance')>=55},
  {id:'cb',  name:'鉄壁ディフェンダー',short:'CB',up:1,stats:['balance','power','iq'], how:'バランス65・パワー60',          ok:s=>rt(s,'balance')>=65&&rt(s,'power')>=60},
  {id:'sg',  name:'守護神',        short:'GK', up:1, stats:['agility','power','balance'],how:'アジリティ65・パワー60・バランス60',ok:s=>rt(s,'agility')>=65&&rt(s,'power')>=60&&rt(s,'balance')>=60},
  {id:'ar',  name:'オールラウンダー',short:'ALL',up:1,all:1,stats:[],                   how:'すべての能力55以上',            ok:s=>SPORT.stats.every(x=>rt(s,x.id)>=55)},
];
const jobOf=s=>JOBS.find(j=>j.id===(s.job||'none'))||JOBS[0];
function jobMult(J,id){if(J.all)return 1.1;return J.stats.includes(id)?(J.up?1.25:1.1):1}

const TITLES = [
  {id:'first',  ic:'👟', name:'はじめの一歩',     how:'初めて練習を記録する',         ok:s=>s.logs.filter(l=>!l.rest).length>=1},
  {id:'lift1',  ic:'🔁', name:'リフティング見習い', how:'リフティング連続10回',         ok:s=>(s.best.lift||0)>=10},
  {id:'lift2',  ic:'🌀', name:'リフティング名人',   how:'リフティング連続50回',         ok:s=>(s.best.lift||0)>=50},
  {id:'lift3',  ic:'👑', name:'リフティング王',     how:'リフティング連続100回',        ok:s=>(s.best.lift||0)>=100},
  {id:'drib1',  ic:'⚡', name:'ドリブラー',        how:'ドリブルが60になる',            ok:s=>rt(s,'dribble')>=60},
  {id:'drib2',  ic:'🌪️', name:'スーパードリブラー', how:'ドリブルが75になる',            ok:s=>rt(s,'dribble')>=75},
  {id:'speed1', ic:'💨', name:'スピードスター',     how:'スピードが60になる',            ok:s=>rt(s,'speed')>=60},
  {id:'agi1',   ic:'🥷', name:'忍者ステップ',       how:'アジリティが60になる',          ok:s=>rt(s,'agility')>=60},
  {id:'pow1',   ic:'💥', name:'パワーキッカー',     how:'パワーが60になる',              ok:s=>rt(s,'power')>=60},
  {id:'run1',   ic:'🦵', name:'鉄の足',            how:'スタミナが60になる',            ok:s=>rt(s,'stamina')>=60},
  {id:'bal1',   ic:'🗿', name:'体幹マスター',       how:'バランスが60になる',            ok:s=>rt(s,'balance')>=60},
  {id:'kick1',  ic:'🎯', name:'キックの名手',       how:'キックが60になる',              ok:s=>rt(s,'kick')>=60},
  {id:'shoot2', ic:'🥅', name:'エースストライカー', how:'シュート10本中8本以上決める',   ok:s=>(s.best.shoot||0)>=8},
  {id:'iq1',    ic:'🧠', name:'ゲームメーカー',     how:'判断力が60になる',              ok:s=>rt(s,'iq')>=60},
  {id:'ovr70',  ic:'💎', name:'ゴールドプレイヤー', how:'総合値が70になる',              ok:s=>ovr(s)>=70},
  {id:'days7',  ic:'📅', name:'コツコツ名人',      how:'合計7日練習する（連続でなくてOK）', ok:s=>practiceDays(s)>=7},
  {id:'days30', ic:'🔥', name:'練習の鬼',          how:'合計30日練習する',              ok:s=>practiceDays(s)>=30},
  {id:'rest',   ic:'🏨', name:'休むのも実力',      how:'宿屋に3回泊まる',               ok:s=>s.logs.filter(l=>l.rest).length>=3},
  {id:'quest10',ic:'📜', name:'クエストハンター',   how:'クエストを10回クリア',          ok:s=>(s.qcount||0)>=10},
  {id:'boss1',  ic:'⚔️', name:'ライバルキラー',     how:'ライバルを1回撃破',             ok:s=>(s.bossWins||0)>=1},
  {id:'boss5',  ic:'🏆', name:'ライバルハンター',   how:'ライバルを5回撃破',             ok:s=>(s.bossWins||0)>=5},
  {id:'fanta',  ic:'✨', name:'魔法の足',          how:'「リフティング名人」と「スーパードリブラー」を取る', ok:s=>has(s,'lift2')&&has(s,'drib2')},
  {id:'ace',    ic:'⭐', name:'チームのエース',     how:'レベル10になる',                ok:s=>lv(s.xp).L>=10},
  {id:'legend', ic:'🐉', name:'レジェンド',        how:'レベル20になる',                ok:s=>lv(s.xp).L>=20},
];
/* スキル＝呪文。条件にコーディネーション能力（定位・変換・連結・反応・識別・リズム・バランス）の考え方を使う */
/* 個人技スキル。tier：gold＝とくに難しい技／blue＝技／green＝心がまえ。name が保存のキー（変えない）
   need:[練習メニュー, 回数] があるものは「あと◯回」を表示する */
const SKILL_TIER={gold:{name:'金スキル',ic:'🌟'},blue:{name:'技スキル',ic:'⚽'},green:{name:'心がまえ',ic:'🍀'}};
const SK=(tier,name,how,ok,need)=>({tier,name,how,ok,need});
const mcount=(s,id)=>s.logs.filter(l=>l.menu===id).length;
const mneed=(id,n)=>s=>mcount(s,id)>=n;
const SKILLS_ALL = [
  // 金スキル（とくに難しい技）
  SK('gold','ルーレット','ドリブル75・ボールタッチ65・バランス60',s=>rt(s,'dribble')>=75&&rt(s,'touch')>=65&&rt(s,'balance')>=60),
  SK('gold','ヒールリフト','リフティング連続50回',s=>(s.best.lift||0)>=50),
  SK('gold','エラシコ','「エラシコ」を15回練習',mneed('elastico',15),['elastico',15]),
  SK('gold','無回転シュート','「シュート」を30回練習・キック75',s=>mcount(s,'shoot')>=30&&rt(s,'kick')>=75,['shoot',30]),
  SK('gold','ノールックパス','「壁パス ワンタッチ」を15回・判断力70',s=>mcount(s,'wall_1t')>=15&&rt(s,'iq')>=70,['wall_1t',15]),
  SK('gold','ドリブルの魔術師','「フェイント突破」を15回・ドリブル85',s=>mcount(s,'cone_1v1')>=15&&rt(s,'dribble')>=85,['cone_1v1',15]),
  SK('gold','超高速ドリブル','「スピードドリブル」を15回・スピード75',s=>mcount(s,'speed_drib')>=15&&rt(s,'speed')>=75,['speed_drib',15]),
  SK('gold','リフティングマスター','リフティング連続200回',s=>(s.best.lift||0)>=200),
  // 技スキル
  SK('blue','またぎフェイント','ドリブルを3回練習',s=>cnt(s,'dribble')>=3),
  SK('blue','ダブルタッチ','ドリブル60',s=>rt(s,'dribble')>=60),
  SK('blue','クライフターン','アジリティ60・ドリブル55',s=>rt(s,'agility')>=60&&rt(s,'dribble')>=55),
  SK('blue','高速カットイン','スピード65・アジリティ60',s=>rt(s,'speed')>=65&&rt(s,'agility')>=60),
  SK('blue','インステップキック','シュートを3回練習',s=>cnt(s,'shoot')>=3),
  SK('blue','コントロールシュート','キック65',s=>rt(s,'kick')>=65),
  SK('blue','ボレーシュート','キック60・バランス60',s=>rt(s,'kick')>=60&&rt(s,'balance')>=60),
  SK('blue','ワンタッチパス','パスを5回練習',s=>cnt(s,'pass')>=5),
  SK('blue','スルーパス','キック60・判断力65',s=>rt(s,'kick')>=60&&rt(s,'iq')>=65),
  SK('blue','足裏コントロール','「足裏コロコロ」を7回練習',mneed('sole_roll',7),['sole_roll',7]),
  SK('blue','インアウト','「インアウト」を5回練習',mneed('inout',5),['inout',5]),
  SK('blue','L字ターン','「L字（引いて横へ）」を5回練習',mneed('l_drag',5),['l_drag',5]),
  SK('blue','Vターン','「Vターン」を5回練習',mneed('v_turn',5),['v_turn',5]),
  SK('blue','ストップ＆ゴー','「ストップ＆ゴー」を5回練習',mneed('stop_go',5),['stop_go',5]),
  SK('blue','ターンの名手','「方向転換ドリブル」を7回練習',mneed('turn_drill',7),['turn_drill',7]),
  SK('blue','1対1の突破','「フェイント突破」を7回練習',mneed('cone_1v1',7),['cone_1v1',7]),
  SK('blue','ピタッとトラップ','「トラップ（止めて蹴る）」を7回練習',mneed('trap',7),['trap',7]),
  SK('blue','浮き球トラップ','「浮き球トラップ」を5回練習',mneed('air_trap',5),['air_trap',5]),
  SK('blue','ロングフィード','「ロングキック」を5回練習・キック60',s=>mcount(s,'long_kick')>=5&&rt(s,'kick')>=60,['long_kick',5]),
  SK('blue','四すみシュート','「コースねらいシュート」を7回練習',mneed('target',7),['target',7]),
  Object.assign(SK('blue','ヘディング','「ヘディングリフティング」を5回練習',mneed('lift_head',5),['lift_head',5]),{hide:true}),   // 練習を一覧から外したので、新しくは取れない
  SK('blue','爆発ダッシュ','「ダッシュ」を7回練習・スピード60',s=>mcount(s,'dash')>=7&&rt(s,'speed')>=60,['dash',7]),
  SK('blue','反応スピード','「反応ダッシュ」を7回練習',mneed('react',7),['react',7]),
  SK('blue','ステップワーク','「ステップワーク」を7回練習',mneed('ladder',7),['ladder',7]),
  SK('blue','空中戦','「なわとび（二重跳び）」を7回・パワー60',s=>mcount(s,'jump')>=7&&rt(s,'power')>=60,['jump',7]),
  SK('blue','両足使い','「両足交互リフティング」を10回練習',mneed('lift_alt',10),['lift_alt',10]),
  // 心がまえ
  SK('green','ハードワーカー','スタミナ65',s=>rt(s,'stamina')>=65),
  SK('green','コツコツ努力家','30日練習する',s=>practiceDays(s)>=30),
  SK('green','休むのも上手','宿屋で5回休む',s=>s.logs.filter(l=>l.rest).length>=5),
  SK('green','研究熱心','「練習ノート」を10回書く',mneed('note',10),['note',10]),
  SK('green','試合で強い','「試合・ミニゲーム」を10回',mneed('game',10),['game',10]),
  SK('green','チームプレーヤー','「チーム練習」を10回',mneed('team',10),['team',10]),
  SK('green','ぶれない体幹','「プランク」を10回練習',mneed('core',10),['core',10]),
  SK('green','負けずぎらい','ライバルに3回勝つ',s=>(s.bossWins||0)>=3),
  SK('green','自己ベスト更新王','自己ベストを10回更新',s=>s.logs.filter(l=>l.pb).length>=10),
];
const SKILLS=SKILLS_ALL.filter(k=>!k.hide);   // 一覧に出すスキル（hide は新しくは取れないもの）
/* スキルの進み具合（0〜1）。練習回数で覚えるものだけ */
const skillProg=(s,k)=>k.need?Math.min(1,mcount(s,k.need[0])/k.need[1]):null;

/* ===== デイリークエスト ===== */
const QPOOL=[
  {id:'q1', t:'合計30分練習する',          ok:L=>L.reduce((a,l)=>a+l.min,0)>=30},
  {id:'q2', t:'2種類以上の練習をする',      ok:L=>new Set(L.map(l=>l.menu)).size>=2},
  {id:'q3', t:'リフティングの記録をつける', ok:L=>L.some(l=>(menuOf(l.menu)||{}).grp==='lift'&&l.rec!=null)},
  {id:'q4', t:'ドリブルの練習をする',         ok:L=>L.some(l=>(menuOf(l.menu)||{}).grp==='dribble')},
  {id:'q5', t:'フィジカルの練習をする',     ok:L=>L.some(l=>(menuOf(l.menu)||{}).cat==='phy')},
  {id:'q6', t:'体幹・バランスの練習をする',     ok:L=>L.some(l=>(menuOf(l.menu)||{}).grp==='core')},
  {id:'q7', t:'自己ベストを更新する',       ok:L=>L.some(l=>l.pb)},
  {id:'q8', t:'キック・シュートの練習をする',ok:L=>L.some(l=>(menuOf(l.menu)||{}).grp==='kick')},
  {id:'q9', t:'練習ノートを書く',           ok:L=>L.some(l=>l.menu==='note')},
  {id:'q10',t:'スピード・アジリティの練習をする',     ok:L=>L.some(l=>(menuOf(l.menu)||{}).grp==='agi')},
];
function quests(d){let seed=[...d].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const pool=[...QPOOL],out=[];
  for(let i=0;i<3;i++){seed=(seed*1103515245+12345)>>>0;out.push(pool.splice(seed%pool.length,1)[0])}return out}

/* ===== 今週のライバル（ボス戦） ===== */
const BOSSES=[
  {name:'リフティング魔人',ic:'👹',menu:'lift',   def:20},
  {name:'ドリブルゴーレム',ic:'🗿',menu:'dribble',def:20},
  {name:'シュート竜',      ic:'🐲',menu:'shoot',  def:5},
  {name:'ヨコトビ忍者',    ic:'🥷',menu:'side',   def:30},
  {name:'スピード狼',      ic:'🐺',menu:'dash',   def:2.8},
  {name:'タイカン巨人',    ic:'🗻',menu:'core',   def:45},
];
const COLORS = ['#e63946','#2b59c3','#21a366','#f28c28','#8e44ad','#222831'];
const SKINS  = ['#ffe0c2','#f1c27d','#c68642','#8d5524'];
const HAIRS  = {m:['さっぱり','ツンツン'], f:['ポニーテール','ボブ']};
const HAIRCOLS = ['#2b1d16','#6b4226','#c98b3c','#1e2a4a'];

/* ===== ショップの アイテム（price＝コイン） ===== */
const BALLS=[
  {id:'b0',name:'クラシック',price:0,base:'#ffffff',pat:'#2d2d35'},
  {id:'b1',name:'レッドボール',price:100,base:'#e63946',pat:'#ffffff'},
  {id:'b2',name:'ネオンボール',price:200,base:'#d7ff3a',pat:'#1d2540',glow:'#d7ff3a'},
  {id:'b3',name:'ブルーフレイム',price:400,base:'#ffffff',pat:'#1f6bff',fire:'#3ad6ff'},
  {id:'b4',name:'ファイアボール',price:400,base:'#ffffff',pat:'#c1121f',fire:'#ff8a00'},
  {id:'b5',name:'ゴールドボール',price:800,base:'#f5c542',pat:'#8a5a00',glow:'#ffd84a'},
];
const BOOTS=[
  {id:'s0',name:'ベーシック',price:0},
  {id:'s1',name:'ホワイト',price:150,col:'#ffffff',acc:'#2b59c3'},
  {id:'s2',name:'レッド',price:150,col:'#e63946',acc:'#ffffff'},
  {id:'s3',name:'ネオングリーン',price:250,col:'#7dff3a',acc:'#1d2540'},
  {id:'s4',name:'ブラック×ゴールド',price:500,col:'#111111',acc:'#f5b301'},
  {id:'s5',name:'ゴールド',price:900,col:'#f5b301',acc:'#ffffff'},
];
const KITS=[
  {id:'k0',name:'マイユニフォーム',price:0},
  {id:'k1',name:'ライトニング',price:300,color:'#111827',color2:'#ffd84a',pattern:5},
  {id:'k2',name:'オーシャン',price:300,color:'#0077b6',color2:'#90e0ef',pattern:6},
  {id:'k3',name:'スターナイト',price:500,color:'#1d2540',color2:'#ffd84a',pattern:7,pants:'#1d2540'},
  {id:'k4',name:'ファイア',price:500,color:'#1a1a1a',color2:'#ff6a00',pattern:8,pants:'#1a1a1a'},
  {id:'k5',name:'ギャラクシー',price:900,color:'#2a0d5e',color2:'#ff7ad9',pattern:6,pants:'#2a0d5e',sock:'#2a0d5e'},
];
const BGS=[
  {id:'g0',name:'ステージの背景',price:0},
  {id:'g1',name:'ナイトスタジアム',price:300,bg:'radial-gradient(circle at 20% 5%,rgba(255,255,255,.6),transparent 20%),radial-gradient(circle at 80% 5%,rgba(255,255,255,.6),transparent 20%),linear-gradient(180deg,#02040c 0%,#0b1d4a 50%,#1f7a3a 50%,#0d3d1c 100%)'},
  {id:'g2',name:'サンセット',price:300,bg:'linear-gradient(180deg,#2b1055 0%,#d53369 40%,#ffb347 60%,#3b2a1a 60%,#120a05 100%)'},
  {id:'g3',name:'さくら',price:400,bg:'radial-gradient(circle at 30% 30%,#ffd1e8 0,transparent 30%),radial-gradient(circle at 75% 20%,#ffb8d9 0,transparent 25%),linear-gradient(180deg,#ffe3f1,#ff8fc2 60%,#a8336b)'},
  {id:'g4',name:'ブルーフレイム',price:600,bg:'repeating-conic-gradient(from 0deg at 50% 40%,rgba(58,214,255,.25) 0 5deg,transparent 5deg 15deg),radial-gradient(circle at 50% 40%,#3ad6ff 0,#0a2470 45%,#02061a 100%)'},
  {id:'g5',name:'ギャラクシー',price:800,bg:'radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 20%,#fff,transparent),radial-gradient(2px 2px at 40% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 85% 60%,#fff,transparent),radial-gradient(circle at 60% 40%,#c86dd7 0,#3a0d6e 40%,#07021a 100%)'},
  {id:'g6',name:'ゴールドラッシュ',price:1200,bg:'repeating-conic-gradient(from 0deg at 50% 40%,rgba(255,255,255,.25) 0 4deg,transparent 4deg 12deg),radial-gradient(circle at 50% 40%,#fff6b0 0,#f5b301 40%,#7a4a00 100%)'},
];
const SHOP=[{cat:'ball',name:'ボール',items:BALLS},{cat:'boot',name:'スパイク',items:BOOTS},{cat:'kit',name:'ユニフォーム',items:KITS},{cat:'bg',name:'背景',items:BGS}];
function wear(s){s.wear=s.wear||{ball:'b0',boot:'s0',kit:'k0',bg:'g0'};s.inv=s.inv||['b0','s0','k0','g0'];return s.wear}
/* 着せ替えを キャラに 反映（over＝試着） */
function dressed(s,over){
  const w={...wear(s),...(over||{})}, c=norm(s.c);
  const k=KITS.find(x=>x.id===w.kit);
  if(k&&k.pattern!=null){c.color=k.color;c.color2=k.color2;c.pattern=k.pattern;if(k.pants)c.pants=k.pants;if(k.sock)c.sock=k.sock}
  const b=BOOTS.find(x=>x.id===w.boot); if(b&&b.col)c.bootOv=b;
  c.ballT=BALLS.find(x=>x.id===w.ball)||BALLS[0];
  return c;
}

/* ===== アプリ内ダイアログ（ブラウザ標準の alert/confirm は使わない） ===== */
const APP_VERSION='0.33.3';
function closeOv(){document.getElementById('ov').classList.remove('show')}
function dialog({icon='',title,msg='',ok='OK',cancel=null,danger=false}){
  return new Promise(res=>{
    const box=document.getElementById('ovbox');
    box.innerHTML=`${icon?`<div class="star">${icon}</div>`:''}<h2 style="font-size:22px">${title}</h2>${msg?`<p class="sub" style="line-height:1.7">${msg}</p>`:''}
      <button class="btn ${danger?'danger':'gold'}" id="dlok">${ok}</button>${cancel?`<button class="btn ghost" id="dlno" style="margin-top:10px">${cancel}</button>`:''}`;
    document.getElementById('ov').classList.add('show');
    document.getElementById('dlok').onclick=()=>{closeOv();res(true)};
    if(cancel)document.getElementById('dlno').onclick=()=>{closeOv();res(false)};
  });
}
/* 保護者の確認（子ども向けアプリのストア審査で必要。データ操作・外部リンク・購入の前に使う） */
function parentGate(){
  const a=13+Math.floor(Math.random()*17), b=3+Math.floor(Math.random()*7);   // 2けた×1けた（九九では解けない）。3回まちがえたら閉じる
  let miss=0;
  return new Promise(res=>{
    const box=document.getElementById('ovbox');
    box.innerHTML=`<div class="star">🔐</div><h2 style="font-size:20px">保護者の方へ</h2><p class="sub" style="line-height:1.7">この先は保護者の方が操作してください。<br>次の答えを入力してください。</p>
      <p style="font-size:30px;font-weight:900;margin:8px 0">${a} × ${b} ＝ ？</p><input type="number" id="pgv" inputmode="numeric" style="margin-bottom:12px">
      <button class="btn gold" id="pgok">確認</button><button class="btn ghost" id="pgno" style="margin-top:10px">やめる</button><p class="sub" id="pgmsg" style="color:#d33;min-height:1em"></p>`;
    document.getElementById('ov').classList.add('show');
    document.getElementById('pgok').onclick=()=>{if(+document.getElementById('pgv').value===a*b){closeOv();res(true);return}
      if(++miss>=3){closeOv();res(false);return}
      document.getElementById('pgv').value='';document.getElementById('pgmsg').textContent=`答えがちがいます（あと${3-miss}回）`};
    document.getElementById('pgno').onclick=()=>{closeOv();res(false)};
  });
}

/* ===== はじめての人向けの 遊び方 ===== */
const TUT=[
  {ic:'⚽',b:'smile',t:'練習を記録しよう',m:'ボクは相棒のボルト！ 練習したら「れんしゅう」から記録。経験値（EXP）がたまってレベルが上がり、能力が伸びていくよ。'},
  {ic:'🏟️',b:'joy',t:'カードが進化する',m:'レベルが上がると、練習場所が 家の庭 → 公園 → 河川敷 … そして満員のスタジアムへ！ 自分の部屋も広く豪華になっていくよ。'},
  {ic:'📜',b:'serious',t:'クエストとライバル',m:'毎日3つのクエストと、週替わりのライバルに挑戦。クリアするとボーナスがもらえるよ。'},
  {ic:'🪙',b:'chest',t:'コインでショップ',m:'練習するとコインがたまる。ショップでボールやスパイクと交換して、着せ替えしよう。'},
  {ic:'🏨',b:'sleep',t:'休むのも練習',m:'HPが減ったら宿屋で休もう。体は休んでいる間に強くなる。目標は週4日の練習だよ。'},
];
function showTutorial(i=0){
  const T=TUT[i], box=document.getElementById('ovbox');
  box.innerHTML=`<div class="star">${boltImg(T.b,'big')}</div><h2 style="font-size:22px">${T.ic} ${T.t}</h2><p style="line-height:1.8">${T.m}</p>
    <div class="tutdots">${TUT.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
    <button class="btn gold" id="tutnext">${i<TUT.length-1?'つぎへ':'はじめる！'}</button>`;
  document.getElementById('ov').classList.add('show');
  document.getElementById('tutnext').onclick=()=>{if(i<TUT.length-1)showTutorial(i+1);else{closeOv();S.tut=1;save()}};
}

/* ===== バックアップ（機種変更やブラウザのデータ消去に備える） ===== */
async function exportData(){
  if(!await parentGate())return;
  await saveBackupFile(S);
}
/* バックアップのファイルを作って、保存（Web）または共有（アプリ版）する。data は記録のかたまり（壊れていてもそのまま入れる） */
async function saveBackupFile(data){
  const json=JSON.stringify({app:'renshu-quest',v:1,date:new Date().toISOString(),data}), name=`renshu-quest-backup-${today()}.json`;
  if(PL.Filesystem&&PL.Share){
    try{
      const w=await PL.Filesystem.writeFile({path:name,data:json,directory:'CACHE',encoding:'utf8'});
      await PL.Share.share({title:'れんしゅうクエストのバックアップ',files:[w.uri]});
    }catch(e){if(!/cancel/i.test(String(e&&e.message)))await dialog({icon:'⚠️',title:'バックアップを保存できませんでした',msg:'スマホの空き容量を確かめて、もう一度試してください。'})}
    return;
  }
  const blob=new Blob([json],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  await dialog({icon:'💾',title:'バックアップを保存しました',msg:'ファイルは大切に保管してください。'});
}
const UNDO_KEY=()=>KEY+'-before-import';   // バックアップを読みこむ前の記録（1つだけ取っておく）
function hasUndo(){try{return !!localStorage.getItem(UNDO_KEY())}catch(e){return false}}
async function importData(){
  if(!await parentGate())return;
  const inp=document.createElement('input'); inp.type='file'; inp.accept='application/json,.json';
  inp.onchange=async()=>{
    const f=inp.files[0]; if(!f)return;
    let d=null;
    try{const j=JSON.parse(await f.text()); if(j&&j.app==='renshu-quest')d=fixData(j.data)}catch(e){}
    if(!d){dialog({icon:'⚠️',title:'読みこめませんでした',msg:'れんしゅうクエストのバックアップファイルを選んでね。'});return}
    if(!await dialog({icon:'📥',title:`「${esc(d.c.name||'名前なし')}」の記録を読みこむ？`,msg:'今の記録は上書きされます。読みこむ前の記録は1つだけ取っておくので、「せってい」から戻せます。',ok:'読みこむ',cancel:'やめる',danger:true}))return;
    if(S){try{localStorage.setItem(UNDO_KEY(),JSON.stringify(S))}catch(e){}}
    S=d; save(); go('home'); dialog({icon:'✅',title:'読みこみました'});
  };
  inp.click();
}
async function undoImport(){
  if(!await parentGate())return;
  let d=null; try{d=fixData(JSON.parse(localStorage.getItem(UNDO_KEY())))}catch(e){}
  if(!d){dialog({icon:'⚠️',title:'戻せる記録がありません'});return}
  if(!await dialog({icon:'↩️',title:'読みこむ前の記録に戻す？',msg:`「${esc(d.c.name||'名前なし')}」の記録に戻します。今の記録は消えます。`,ok:'戻す',cancel:'やめる',danger:true}))return;
  S=d; save(); try{localStorage.removeItem(UNDO_KEY())}catch(e){}
  go('home'); dialog({icon:'✅',title:'元に戻しました'});
}

/* ===== 効果音・振動（音声ファイルなし。Web Audio で その場で鳴らす） ===== */
let AC=null;
function sfx(kind){
  if(!S||S.sound===false)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    const N={ok:[[660,.08],[880,.12]],coin:[[988,.06],[1319,.14]],level:[[523,.1],[659,.1],[784,.1],[1047,.3]],stage:[[392,.12],[523,.12],[659,.12],[784,.12],[1047,.45]]}[kind]||[[880,.05]];
    let t=AC.currentTime;
    N.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
      o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.03);t+=d*.9});
    if(navigator.vibrate)navigator.vibrate(kind==='level'||kind==='stage'?[30,40,70]:15);
  }catch(e){}
}
async function openPrivacy(){if(await parentGate())location.href='privacy.html'}

/* ===== 宝箱でしか手に入らない レアアイテム ===== */
BALLS.push({id:'b6',name:'レインボーボール',price:-1,rare:1,base:'#ff8ad8',pat:'#ffffff',glow:'#7be3ff'});
BOOTS.push({id:'s6',name:'クリスタル',price:-1,rare:1,col:'#a8e6ff',acc:'#ffffff'});
KITS.push({id:'k6',name:'レジェンド',price:-1,rare:1,color:'#0b0b0b',color2:'#f5b301',pattern:6,pants:'#0b0b0b'});
BGS.push({id:'g7',name:'オーロラ',price:-1,rare:1,bg:'radial-gradient(1.5px 1.5px at 25% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 75% 30%,#fff,transparent),linear-gradient(170deg,#04101f 0%,#0b4d4a 35%,#3ee08f 50%,#7b5cff 70%,#04101f 100%)'});
const CHEST_ITEMS=[['ball','b6'],['boot','s6'],['kit','k6'],['bg','g7']];
/* AIイラストの新商品（img/items/ に画像） */
BALLS.push({id:'b7',name:'ナイトスカイ',price:600,base:'#2a1f6b',pat:'#ffd84a',glow:'#8a7bff'},
           {id:'b8',name:'サンダーボール',price:600,base:'#1d2540',pat:'#7be3ff',glow:'#3ad6ff'},
           {id:'b9',name:'アイスクリスタル',price:700,base:'#bfe9ff',pat:'#5aa8d8',glow:'#bfe9ff'});
BOOTS.push({id:'s7',name:'ブルーフレイム',price:600,col:'#1f5fd6',acc:'#7be3ff'},
           {id:'s8',name:'サンダー',price:600,col:'#1d2540',acc:'#7be3ff'},
           {id:'s9',name:'レインボー',price:800,col:'#ff5fd2',acc:'#ffd84a'});
KITS.push({id:'k7',name:'チームカラー',price:200,color:'#1d2a6b',color2:'#5fb3ff',pattern:4},
          {id:'k8',name:'白×赤たすき',price:300,color:'#ffffff',color2:'#e63946',pattern:4},
          {id:'k9',name:'赤白ストライプ',price:300,color:'#e63946',color2:'#ffffff',pattern:1},
          {id:'k10',name:'グリーンボーダー',price:300,color:'#21a366',color2:'#ffffff',pattern:2});
const ITEM_IMG={b0:'ball-1',b1:'ball-2',b2:'ball-3',b3:'ball-4',b4:'ball-5',b5:'ball-6',b6:'ball-7',b7:'ball-8',b8:'ball-9',b9:'ball-10',
  s0:'boot-1',s1:'boot-2',s2:'boot-3',s3:'boot-4',s4:'boot-5',s5:'boot-6',s6:'boot-7',s7:'boot-8',s8:'boot-9',s9:'boot-10',
  k1:'kit-2',k2:'kit-3',k3:'kit-4',k4:'kit-5',k5:'kit-6',k6:'kit-9',k7:'kit-1',k8:'kit-7',k9:'kit-8',k10:'kit-10'};
[...BALLS,...BOOTS,...KITS].forEach(it=>{if(ITEM_IMG[it.id])it.img=`img/items/${ITEM_IMG[it.id]}.webp`});
BOOTS.find(x=>x.id==='s1').name='ホワイト×ブルー';
/* 月間チャレンジロードの 限定背景（毎月ちがう） */
const MONTH_BG=[
  ['お正月','linear-gradient(180deg,#b3001b,#ffcf5a 55%,#7a0010)'],['ゆきぐに','linear-gradient(180deg,#a9c9ff,#ffffff 60%,#c7d7ef)'],
  ['ひなまつり','linear-gradient(180deg,#ffb3d1,#fff0f5 55%,#7bbf6a)'],['はるかぜ','linear-gradient(180deg,#9fe0ff,#fff7c2 55%,#8fd36b)'],
  ['しんりょく','linear-gradient(180deg,#5fd38b,#e6ffd9 55%,#2e8b57)'],['あじさい','linear-gradient(180deg,#6a7bd8,#c9a7ff 55%,#3c4a99)'],
  ['なつまつり','radial-gradient(circle at 50% 30%,#ffd84a 0,#ff6a00 35%,#2b0a3d 75%)'],['はなび','radial-gradient(circle at 30% 30%,#ff5fd2 0,transparent 25%),radial-gradient(circle at 70% 25%,#7be3ff 0,transparent 25%),linear-gradient(180deg,#05061a,#1b1450)'],
  ['おつきみ','radial-gradient(circle at 70% 25%,#fff6c2 0,#ffd84a 10%,transparent 12%),linear-gradient(180deg,#0b1030,#27306b 60%,#3a2a10)'],['ハロウィン','radial-gradient(circle at 50% 35%,#ff8a00 0,#5a1a6b 55%,#0b0410)'],
  ['もみじ','linear-gradient(180deg,#ffb347,#e2532d 55%,#5a1a0b)'],['クリスマス','radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 20%,#fff,transparent),linear-gradient(180deg,#0b3d1f,#c1121f 70%,#f5f5f5)'],
];
MONTH_BG.forEach(([n,bg],i)=>BGS.push({id:'m'+(i+1),name:`${i+1}月限定：${n}`,price:-1,season:1,bg}));
const ROAD_STEP=120, ROAD_TIERS=10;
function roadReward(n){return n===ROAD_TIERS?{bg:'m'+(new Date().getMonth()+1)}:n===5?{chest:1}:{coin:10+n*10}}
function season(){const m=today().slice(0,7);if(!S.season||S.season.m!==m)S.season={m,xp:0,tier:0};return S.season}

/* ===== 相棒キャラ「ボルト」 ===== */
function buddySVG(){return `<svg viewBox="0 0 60 60" class="buddy"><defs><radialGradient id="bdg" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd8ea"/></radialGradient></defs>
  <path d="M10 26 Q2 18 6 10 Q12 18 16 20Z M50 26 Q58 18 54 10 Q48 18 44 20Z" fill="#f3dc8f" stroke="#8a6a1b" stroke-width="1.5"/>
  <circle cx="30" cy="32" r="20" fill="url(#bdg)" stroke="#2d2d35" stroke-width="2"/><path d="M30 18 l6 4.4 -2.3 7 h-7.4 l-2.3 -7z" fill="#2d2d35"/>
  <ellipse cx="23" cy="36" rx="3.2" ry="4" fill="#1a1020"/><ellipse cx="37" cy="36" rx="3.2" ry="4" fill="#1a1020"/><circle cx="24" cy="34.5" r="1.2" fill="#fff"/><circle cx="38" cy="34.5" r="1.2" fill="#fff"/>
  <path d="M25 44 Q30 48 35 44" stroke="#1a1020" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="42" rx="3" ry="1.8" fill="#ff8a8a" opacity=".6"/><ellipse cx="42" cy="42" rx="3" ry="1.8" fill="#ff8a8a" opacity=".6"/></svg>`}
let buddyIdx=0;
/* ボルトの表情イラスト（img/bolt/bolt-1〜10）。f＝表情番号 */
const BOLT={smile:1,joy:2,wink:3,cheer:4,wow:5,sleep:6,worry:7,serious:8,chest:9,trophy:10};
const boltImg=(f,cls)=>`<img class="boltimg ${cls||''}" src="img/bolt/bolt-${BOLT[f]||f}.webp" alt="ボルト">`;
function buddyLines(){
  const L=[], hp=Math.round(S.hp??100), td=S.logs.filter(l=>l.date===today()&&!l.rest), wd=weekDays(), st=streak(), nm=esc(norm(S.c).name);
  const rested=S.logs.some(l=>l.date===today()&&l.rest);
  const q=quests(today()).find(x=>!((S.qd&&S.qd[today()])||[]).includes(x.id));
  if(S.charmUsed===today()) L.push({f:'wink',t:'きのうはお休みだったけど、お守りが連続記録を守ってくれたよ！'});
  if(hp<25) L.push({f:'worry',t:'つかれてるみたい…。今日は宿屋でゆっくり休もう。休むのも練習だよ！'});
  if(rested) L.push({f:'sleep',t:'今日は宿屋でおやすみ…。しっかり休んで、明日またがんばろう。'});
  const pend=chestsPending(); if(pend) L.push({f:'chest',t:`宝箱が${pend}個あるよ！ 開けてみて！`});
  if(td.length) L.push({f:'joy',t:`${nm}選手、今日もナイス練習！ 明日もいっしょにがんばろう！`});
  else if(!rested) L.push({f:'serious',note:!!q&&q.id==='q9',t:q?`今日はなにを練習する？ クエスト「${q.t}」に挑戦してみよう！`:`${nm}選手、今日はどんな練習をする？`});
  if(S.boss&&!S.boss.beaten) L.push({f:'wow',t:`今週のライバル「${BOSSES[S.boss.idx].name}」が待ってるよ！`});
  if(wd>=WEEK_GOAL) L.push({f:'trophy',t:'今週の目標達成！ キミは最高だ！'});
  else if(wd>0) L.push({f:'cheer',t:`あと${WEEK_GOAL-wd}日で今週の目標達成だよ！`});
  if(st>=3) L.push({f:'cheer',t:`${st}日連続！ その調子！`});
  const sp=season(), nxt=Math.min(ROAD_TIERS,sp.tier+1);
  if(sp.tier<ROAD_TIERS) L.push({f:'smile',t:`チャレンジロードの次の報酬まで、あと${nxt*ROAD_STEP-sp.xp} EXP！`});
  L.push({f:'smile',t:'ボクはボルト。キミの練習をずっと応援してるよ！'});
  return L;
}
/* 「練習ノートを書く」をすすめるときは、その場で書けるボタンを付ける */
const bubbleHTML=x=>x.t+(x.note?'<button class="bnote" onclick="event.stopPropagation();openTodayNote()">📓 ここで書く</button>':'');
function buddyNext(){
  buddyIdx++; const L=buddyLines(), x=L[buddyIdx%L.length];
  document.querySelector('.buddycard .bubble').innerHTML=bubbleHTML(x);   // 名前は buddyLines で esc ずみ
  const im=document.querySelector('.buddycard .boltimg'); im.src=`img/bolt/bolt-${BOLT[x.f]}.webp`;
  im.classList.remove('hop'); void im.offsetWidth; im.classList.add('hop');
}
function buddyCard(){const L=buddyLines(), x=L[buddyIdx%L.length];
  return `<div class="buddycard" onclick="buddyNext()">${boltImg(x.f,'hop')}<div class="bubble">${bubbleHTML(x)}</div></div>`}

/* ===== 宝箱（練習60分ごとに1個。中身はランダム） ===== */
const totalMin=()=>S.logs.filter(l=>!l.rest).reduce((a,l)=>a+(l.min||0),0);
const chestsPending=()=>Math.max(0,Math.floor(totalMin()/60)+(S.bonusChest||0)-(S.chestOpened||0));
function chestCard(){
  const p=chestsPending(), rest=60-totalMin()%60;
  return `<div class="card chestcard"><div class="row"><span class="chestic ${p?'shake':''}">🎁</span><div style="flex:1"><h3>${p?`宝箱が ${p}個 あるよ！`:'宝箱'}</h3><p class="sub" style="margin:4px 0 0">${p?'タップして開けよう':`練習あと${rest}分で 宝箱をゲット`}</p></div>${p?'<button class="btn gold" id="chestopen" style="width:auto;padding:10px 18px">開ける</button>':''}</div></div>`;
}
function openChest(){
  if(!chestsPending())return;
  S.chestOpened=(S.chestOpened||0)+1; S.inv=S.inv||[];
  const r=Math.random(), notOwned=CHEST_ITEMS.filter(([c,id])=>!S.inv.includes(id));
  let html;
  if(r<.12&&notOwned.length){const [cat,id]=notOwned[Math.floor(Math.random()*notOwned.length)], it=SHOP.find(x=>x.cat===cat).items.find(x=>x.id===id);
    S.inv.push(id); html=`<div class="rare">★ レアアイテム ★</div><div class="bigicon">${itemIcon(cat,it)}</div><p><b>${it.name}</b> を手に入れた！</p><p class="sub">宝箱でしか手に入らないよ。着せ替えで使ってみよう</p>`; sfx('stage')}
  else {const c=r<.45?30+Math.floor(Math.random()*4)*10:r<.85?60+Math.floor(Math.random()*5)*10:150;
    S.coin=(S.coin||0)+c; html=`<div class="bigcoin">🪙</div><p style="font-size:26px;font-weight:900;margin:6px 0">${c} コイン</p>${c>=150?'<p class="rare">大当たり！</p>':''}`; sfx('coin')}
  save();
  const box=document.getElementById('ovbox'), rare=html.includes('class="rare"');
  box.innerHTML=`<div class="chestwait ${rare?'rarebox':''}" id="chestwait"><div class="chestbig">🎁</div><p class="sub">タップして開けよう！</p></div>`;
  document.getElementById('ov').classList.add('show');
  const w=document.getElementById('chestwait'); let opened=false;
  const reveal=()=>{if(opened)return;opened=true;w.classList.add('burst');vib(rare?[60,40,60,40,160]:[50]);
    setTimeout(()=>{box.innerHTML=`<div class="chestopen ${rare?'rareglow':''}">${boltImg('chest','big')}</div><h2>宝箱を開けた！</h2>${html}<button class="btn gold" id="chestok">${chestsPending()?'次の宝箱を開ける':'やったね！'}</button>`;
      if(rare)confetti();
      const ok=document.getElementById('chestok'); if(ok)ok.onclick=()=>{if(chestsPending())openChest();else{document.getElementById('ov').classList.remove('show');render()}};
    },420)};
  w.onclick=reveal;
}

/* ===== 月間チャレンジロード（毎月リセット。報酬は練習で必ずもらえる） ===== */
function roadCard(){
  const sp=season(), d=new Date(), left=new Date(d.getFullYear(),d.getMonth()+1,0).getDate()-d.getDate();
  const nxt=Math.min(ROAD_TIERS,sp.tier+1), rw=roadReward(nxt), bgi=BGS.find(x=>x.id==='m'+(d.getMonth()+1));
  return `<div class="card roadcard"><h3>🛣️ ${d.getMonth()+1}月のチャレンジロード <span class="sub">${sp.tier}/${ROAD_TIERS}</span></h3>
    <div class="road">${Array.from({length:ROAD_TIERS},(_,i)=>`<i class="${i<sp.tier?'on':''} ${i===ROAD_TIERS-1?'goal':''}">${i===ROAD_TIERS-1?'👑':i===4?'🎁':''}</i>`).join('')}</div>
    ${sp.tier<ROAD_TIERS?`<p class="sub" style="margin:8px 0 0">次の報酬：<b style="color:var(--gold2)">${rw.bg?'限定背景「'+bgi.name+'」':rw.chest?'宝箱':'🪙'+rw.coin}</b>（あと${nxt*ROAD_STEP-sp.xp} EXP）</p>`:'<p class="sub" style="margin:8px 0 0">🎉 今月のロード完走！ 来月も新しい限定背景が待ってるよ</p>'}
    <p class="sub" style="margin:2px 0 0">ゴールの報酬：限定背景「${bgi.name}」　（今月はあと${left}日）</p></div>`;
}
function roadGain(xp,notes){
  const sp=season(); sp.xp+=xp; let c=0;
  while(sp.tier<ROAD_TIERS&&sp.xp>=(sp.tier+1)*ROAD_STEP){
    sp.tier++; const r=roadReward(sp.tier);
    if(r.coin)c+=r.coin;
    if(r.chest){S.bonusChest=(S.bonusChest||0)+1;notes.push('🛣️ チャレンジロード報酬：宝箱 ×1')}
    if(r.bg){S.inv=S.inv||[];if(!S.inv.includes(r.bg))S.inv.push(r.bg);notes.push(`🛣️ ロード完走！ 限定背景「${BGS.find(x=>x.id===r.bg).name}」をゲット`)}
  }
  if(c)notes.push(`🛣️ チャレンジロード報酬：🪙${c}`);
  return c;
}

/* ===== お守り（1日休んでも 連続記録を守る。週の目標を達成すると +1） ===== */
function dailyCheck(){
  if(S.dcheck===today())return; S.dcheck=today();
  if(S.charm==null)S.charm=1;
  const y=new Date();y.setDate(y.getDate()-1);const y2=new Date();y2.setDate(y2.getDate()-2);
  const days=new Set([...S.logs.map(l=>l.date),...(S.frozen||[])]);
  if(!days.has(ds(y))&&days.has(ds(y2))&&S.charm>0){S.charm--;S.frozen=[...(S.frozen||[]),ds(y)];S.charmUsed=today()}
  // 週のふりかえり（月曜はじめに 先週のまとめ）
  const lastW=new Date(mondayOf(new Date()));lastW.setDate(lastW.getDate()-7);const a=ds(lastW),e=new Date(lastW);e.setDate(e.getDate()+6);const b=ds(e);
  const L=S.logs.filter(l=>l.date>=a&&l.date<=b);
  if(S.recapWeek!==weekKey()&&L.length){S.recapWeek=weekKey();S.recapPending={a,b,days:new Set(L.filter(l=>!l.rest).map(l=>l.date)).size,min:L.reduce((t,l)=>t+(l.min||0),0),xp:L.reduce((t,l)=>t+(l.xp||0),0),pb:L.filter(l=>l.pb).length,rest:L.filter(l=>l.rest).length}}
  save();
}
function showRecap(){
  const R=S.recapPending; if(!R)return; S.recapPending=null; save();
  const msg=R.days>=WEEK_GOAL?'目標の週4日を達成！ 最高の1週間だったね！':R.days>=2?'しっかり練習できたね。今週はもう1日ふやしてみよう！':'今週はクエストをひとつずつクリアしていこう！';
  const box=document.getElementById('ovbox');
  box.innerHTML=`<div class="star">${boltImg(R.days>=WEEK_GOAL?'trophy':'cheer','big')}</div><h2 style="font-size:22px">先週のふりかえり</h2><p class="sub">${R.a.slice(5).replace('-','/')} 〜 ${R.b.slice(5).replace('-','/')}</p>
    <div class="recap"><div><b>${R.days}</b><span>練習した日</span></div><div><b>${R.min}</b><span>練習（分）</span></div><div><b>${R.xp}</b><span>EXP</span></div><div><b>${R.pb}</b><span>自己ベスト</span></div></div>
    <p style="line-height:1.7">${msg}</p><button class="btn gold" id="rcok">今週もがんばる！</button>`;
  document.getElementById('ov').classList.add('show');
  document.getElementById('rcok').onclick=closeOv;
}

/* ===== 紙吹雪（レベルアップの演出） ===== */
function confetti(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const c=document.createElement('div');c.className='confetti';
  const cols=['#f3dc8f','#d4af37','#7be3ff','#ff8ad8','#7be3a6','#fff'];
  c.innerHTML=Array.from({length:40},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%cols.length]};animation-delay:${Math.random()*.5}s;animation-duration:${1.6+Math.random()*1.2}s;transform:rotate(${Math.random()*360}deg)"></i>`).join('');
  document.body.appendChild(c); setTimeout(()=>c.remove(),3500);
}

/* ===== アプリ版（ストア版）だけで使う機能。Webでは何もしない ===== */
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const PL=NATIVE?(Capacitor.Plugins||{}):{};

/* ===== データ保存 ===== */
/* 兄弟で使えるように、選手（プロフィール）ごとに別々に保存する。1人目は昔からのキーのまま（データ移行なし） */
const PKEY='renshu-quest-profiles', MAX_PROF=4;
const profKey=id=>id?`renshu-quest-v1-p${id}`:'renshu-quest-v1';
function profMeta(){let m=null;try{m=JSON.parse(localStorage.getItem(PKEY))}catch(e){}
  m=m&&m.list?m:{cur:0,list:[{id:0}]};
  m.list.forEach(x=>{if(!x.name){try{const d=JSON.parse(localStorage.getItem(profKey(x.id)));if(d&&d.c){x.name=d.c.name;x.lv=lv(d.xp||0).L;x.av=d.c.avatar||''}}catch(e){}}});   // 一覧に名前がなければ、その選手のデータから読む
  return m}
function saveMeta(m){const t=JSON.stringify(m);try{localStorage.setItem(PKEY,t)}catch(e){}if(PL.Preferences)PL.Preferences.set({key:PKEY,value:t}).catch(()=>{})}
let KEY=profKey(profMeta().cur);
/* アプリ版は 端末の保存領域（Preferences）にも二重に保存する（WebViewのデータが消えても記録が残る） */
async function restoreNative(){
  if(!PL.Preferences)return;
  try{
    const restore=async k=>{let ls=null;try{ls=localStorage.getItem(k)}catch(e){}
      const r=await PL.Preferences.get({key:k});if(!ls&&r&&r.value){try{localStorage.setItem(k,r.value)}catch(e){}}};
    await restore(PKEY);
    const m=profMeta(); for(const x of m.list)await restore(profKey(x.id));
    KEY=profKey(m.cur);
  }catch(e){}
}
let S=null, tab='home', draft={menu:null,min:5,rec:''};
const MIN_CHOICES=[5,10,15,20,30,45,60,90];   // 練習時間のボタン（つまみは子どもに難しいのでボタンで選ぶ）
/* 記録のかたまりの形を確かめて、こわれている所を直す（アップデートの移行もれ・途中で止まった保存・古いバックアップ対策）。
   選手（c）がなければ null。それ以外は、使える所を残して足りない所を初期値で補う */
const REC_RESET=['inout','dribble','figure8','speed_drib','lift_thigh','pass','dash','cone_shuttle','squat','jump','run','rope_long','one_leg','df_step'];   // v0.25 で記録のしかたが変わった練習
function fixData(d){
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x), num=(x,def=0)=>typeof x==='number'&&isFinite(x)&&x>=0?x:def;
  if(!obj(d)||!obj(d.c))return null;
  if(typeof d.c.name!=='string')d.c.name=String(d.c.name??'');
  d.c.name=d.c.name.slice(0,20);
  if(d.c.avatar!=null&&!AVATARS.some(a=>a.id===d.c.avatar))d.c.avatar=null;   // 知らないキャラ名は入れない（下の load で最初のキャラへ）
  ['logs','titles','skills','frozen','inv'].forEach(k=>{if(!Array.isArray(d[k]))d[k]=[]});
  d.logs=d.logs.filter(l=>obj(l)&&typeof l.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(l.date));
  d.logs.forEach(l=>{if('min' in l)l.min=num(l.min);if('xp' in l)l.xp=num(l.xp)});
  d.logs.sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);   // 新しい順（同じ日の中の順番はそのまま）
  ['titles','skills','frozen','inv'].forEach(k=>{d[k]=d[k].filter(x=>typeof x==='string')});
  ['stats','best','qd'].forEach(k=>{if(!obj(d[k]))d[k]={}});
  if(d.lvGoal!=null&&!obj(d.lvGoal))delete d.lvGoal;
  d.xp=num(d.xp); d.coin=num(d.coin);
  if(d.hp!=null)d.hp=Math.min(100,num(d.hp,100));
  ['timer','boss','place','season','pmsg','wear'].forEach(k=>{if(d[k]!=null&&!obj(d[k]))delete d[k]});
  if((d.menuV||1)<2){   // v0.25：練習メニューの見直しで「記録のしかた」が変わった練習は、自己ベストと記録の数字をリセット
    REC_RESET.forEach(id=>{delete d.best[id]});
    d.logs.forEach(l=>{if(REC_RESET.includes(l.menu))delete l.rec});
    if(d.boss&&BOSSES[d.boss.idx]&&REC_RESET.includes(BOSSES[d.boss.idx].menu))delete d.boss;   // 今週のライバルも決め直す
    d.menuV=2;
  }
  return d;
}
function load(){S=null;let t=null;try{t=localStorage.getItem(KEY);if(t)S=fixData(JSON.parse(t))}catch(e){}
  if(t&&!S){try{if(!localStorage.getItem(KEY+'-broken'))localStorage.setItem(KEY+'-broken',t)}catch(e){}}   // 読めなかった記録も、消さずに控えを残す
  if(!S)return;
  S.ver=S.ver||2;
  if(S.c&&!S.c.avatar)S.c.avatar=defaultAvatar(S.c);   // 「自分で作る」は廃止 → イラストのキャラへ
  if(S.c&&!AVATARS.some(a=>a.id===S.c.avatar))S.c.avatar=defaultAvatar(S.c);   // なくなったキャラ（ちゃ髪など）→ 最初のキャラへ
  const st=S.stats||{};
  if(st.lift!=null&&st.touch==null) S.stats={...freshStats(),dribble:st.dribble||0,touch:st.lift||0,kick:(st.shoot||0)+(st.pass||0),stamina:st.stamina||0};
  else S.stats={...freshStats(),...st};
}
let saveWarned=false;
function save(){const t=JSON.stringify(S);try{localStorage.setItem(KEY,t)}catch(e){
    // 容量がいっぱいなどで保存できなかった（アプリ版は Preferences にも保存するので、知らせるのは Web版だけ）
    if(!PL.Preferences&&!saveWarned){saveWarned=true;setTimeout(()=>dialog({icon:'⚠️',title:'記録を保存できませんでした',msg:'スマホの空き容量が少ないか、ブラウザの設定で保存が止められている可能性があります。保護者の方は「せってい」からバックアップを保存してください。'}),0)}}
  if(S&&S.c){const m=profMeta(),x=m.list.find(p=>p.id===m.cur);if(x&&(x.name!==S.c.name||x.lv!==lv(S.xp).L||x.av!==S.c.avatar)){x.name=S.c.name;x.lv=lv(S.xp).L;x.av=S.c.avatar||'';saveMeta(m)}}
  if(PL.Preferences)PL.Preferences.set({key:KEY,value:t}).catch(()=>{});
  remindSoon();
}
/* ===== 練習リマインダー（アプリ版のみ）。毎日決まった時間に ボルトがやさしく声をかける =====
   今日すでに練習（または休養）していたら、今日の分は出さない。7日先まで予約して、開くたびに予約しなおす */
const REMIND_TIMES=['16:00','17:00','18:00','19:00','20:00'];
const REMIND_MSG=['今日の練習、なにをする？ ボルトが待ってるよ！','5分だけでもOK！ ボールにさわってみよう','クエストに挑戦してみよう！ 練習した分だけ強くなるよ','今日も1つ、自己ベストをねらってみる？','つかれている日は宿屋で休むのも練習だよ'];
let remindT=null;
function remindSoon(){if(!PL.LocalNotifications)return;clearTimeout(remindT);remindT=setTimeout(remindSchedule,800)}
async function remindSchedule(){
  const LN=PL.LocalNotifications; if(!LN||!S)return;
  try{
    await LN.cancel({notifications:[1,2,3,4,5,6,7].map(id=>({id}))});
    if(!S.remind)return;
    const [h,m]=S.remind.split(':').map(Number), now=new Date(), done=S.logs.some(l=>l.date===today()), list=[];
    for(let i=0;i<7;i++){
      const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,h,m,0);
      if(at<=now||(i===0&&done))continue;
      list.push({id:i+1,title:'れんしゅうクエスト',body:REMIND_MSG[(at.getDate()+i)%REMIND_MSG.length],schedule:{at},smallIcon:'ic_stat_rq',iconColor:'#D4AF37'});
    }
    if(list.length)await LN.schedule({notifications:list});
  }catch(e){}
}
async function setRemind(){
  const LN=PL.LocalNotifications; if(!LN)return;
  const cur=S.remind||null, opts=[null,...REMIND_TIMES], next=opts[(opts.indexOf(cur)+1)%opts.length];
  if(next&&!cur){
    try{const p=await LN.requestPermissions(); if(p.display!=='granted'){dialog({icon:'🔕',title:'通知がオフになっています',msg:'スマホの「設定」→「通知」で、れんしゅうクエストの通知を許可してください。'});return}}catch(e){return}
  }
  S.remind=next; save(); render(); sfx('ok');
}
const need=L=>40+L*20;
function lv(xp){let L=1,r=xp;while(r>=need(L)){r-=need(L);L++}return{L,r,n:need(L)}}
const has=(s,id)=>s.titles.includes(id);
/* のうりょく値：40からスタート、3ポイントで +1（最大99） */
const rt=(s,id)=>Math.min(99,40+Math.floor(s.stats[id]/3));
const ovr=s=>Math.round(SPORT.stats.reduce((a,x)=>a+rt(s,x.id),0)/SPORT.stats.length);
const cnt=(s,m)=>s.logs.filter(l=>l.menu===m||(menuOf(l.menu)||{}).grp===m).length;
const ratings=s=>Object.fromEntries(SPORT.stats.map(x=>[x.id,rt(s,x.id)]));
function position(s){return jobOf(s).name}
function radar(s){
  const N=SPORT.stats.length,R=74,cx=110,cy=102;
  const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
  let g='';
  [1,.66,.33].forEach(f=>g+=`<polygon points="${SPORT.stats.map((_,i)=>pt(i,R*f).join(',')).join(' ')}" fill="none" stroke="#22304d" stroke-width="2"/>`);
  const vals=SPORT.stats.map((x,i)=>pt(i,Math.max(.12,(rt(s,x.id)-30)/69)*R).join(','));
  g+=`<polygon points="${vals.join(' ')}" fill="rgba(0,212,255,.25)" stroke="#00d4ff" stroke-width="3" stroke-linejoin="round"/>`;
  SPORT.stats.forEach((x,i)=>{const [px,py]=pt(i,R+20);g+=`<text x="${px}" y="${py-5}" text-anchor="middle" dominant-baseline="middle" font-size="10.5" font-weight="700" fill="#cfe0ff">${x.name}</text><text x="${px}" y="${py+8}" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="800" fill="#00d4ff">${rt(s,x.id)}</text>`});
  return `<svg viewBox="-30 -10 280 230" style="width:100%;max-width:340px;display:block;margin:0 auto">${g}</svg>`;
}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const practiceDays=s=>new Set(s.logs.filter(l=>!l.rest).map(l=>l.date)).size;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ===== キャラクター ===== */
const HAIRSTYLES=['さっぱり','ツンツン','マッシュ','ぼうず','ポニーテール','ツインテール','ボブ','ロング'];
const DEF={avatar:'',age:10,sex:'m',skin:'#ffe0c2',build:1,face:0,brow:0,mouth:0,cheek:0,eye:0,eyeCol:'#5a3522',eyeSize:1,lash:0,
  hair:0,hairColor:'#2b1d16',tip:'',color:'#2b59c3',color2:'#ffffff',pattern:0,num:10,pants:'#ffffff',sock:'',bootCol:'#2d2d35',acc:0};
function norm(c){
  c=c||{};
  const o={...DEF,...c};
  if(!c.v){ if(c.sex==='f'){o.hair=((c.hair||0)%2)?6:4;o.lash=1} else o.hair=(c.hair||0)%2; o.v=2 }
  return o;
}
const MIR=x=>`<g transform="translate(200 0) scale(-1 1)">${x}</g>`;

/* 成長ステージ：レベルで かいほう。ステージが上がるほど 舞台と ポーズが かっこよくなる */
/* ステージ＝練習する場所（レベルで上がる）。絵は img/stages/stage-1〜8.webp（なければ下のグラデーション） */
const STAGES=[
  {lv:1,  name:'家の庭',           bg:'linear-gradient(180deg,#7cc6ff 0%,#c9ecff 46%,#8a6a45 46%,#8a6a45 49%,#6cbf4f 49%,#3f8f33 100%)'},
  {lv:3,  name:'近所の公園',       bg:'linear-gradient(180deg,#8fd0ff 0%,#dff3ff 50%,#d9b77c 50%,#b8915a 100%)'},
  {lv:6,  name:'大きな公園',       bg:'linear-gradient(180deg,#5fb3ff 0%,#bfe6ff 44%,#3f8f3a 44%,#5cb848 60%,#3c8a34 100%)'},
  {lv:10, name:'河川敷',           bg:'linear-gradient(180deg,#ffb37a 0%,#ffe0b8 36%,#4f8fd6 36%,#2f6fb8 46%,#6cbf4f 46%,#3f8f33 100%)'},
  {lv:15, name:'小学校のグラウンド', bg:'linear-gradient(180deg,#6fbfff 0%,#cdeeff 40%,#e8e2d4 40%,#e8e2d4 44%,#c49a62 44%,#a37a45 100%)'},
  {lv:21, name:'フットサルコート', bg:'radial-gradient(circle at 20% 8%,rgba(255,255,255,.7),transparent 14%),radial-gradient(circle at 80% 8%,rgba(255,255,255,.7),transparent 14%),linear-gradient(180deg,#0b1a3a 0%,#1d3b6e 42%,#20a34a 42%,#1a8a3d 100%)'},
  {lv:28, name:'天然芝のピッチ',   bg:'repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 28px,transparent 28px 56px),linear-gradient(180deg,#3d8fe0 0%,#a9d8ff 40%,#2f9e4f 40%,#1f7a3a 100%)'},
  {lv:36, name:'満員のスタジアム', bg:'radial-gradient(circle at 15% 5%,#fff 0,transparent 12%),radial-gradient(circle at 85% 5%,#fff 0,transparent 12%),repeating-linear-gradient(90deg,#c0392b 0 6px,#f5b301 6px 12px,#2b59c3 12px 18px,#eaeaea 18px 24px),linear-gradient(180deg,#050b1f 0%,#14306b 24%,transparent 24%,transparent 42%,#2fa84f 42%,#155c2b 100%)'},
];
const stageImg=i=>`url('img/stages/stage-${i+1}.webp')`;
const POSE_OF=[0,0,1,1,2,3,3,4];
function stageOf(L){let r=0;STAGES.forEach((x,i)=>{if(L>=x.lv)r=i});return r}
/* 部屋：階級と同じタイミングで引っこし、広く豪華になる。絵は img/room/room-1〜8.webp（なければグラデーション）
   cap＝飾れる数（トロフィー・メダル・ボール・くつ）。部屋が広いほど たくさん飾れる */
const ROOMS=[
  {name:'せまい物置部屋',   wall:'#8d7b68',wall2:'#6f604f',floor:'#7a6048',cap:2},
  {name:'小さな子ども部屋', wall:'#d9c7a5',wall2:'#bba984',floor:'#9a7650',cap:3},
  {name:'サッカー好きの部屋',wall:'#9fc3e8',wall2:'#7ea6d1',floor:'#a77b4f',cap:4},
  {name:'広めの自分の部屋', wall:'#e8e2d4',wall2:'#cfc6b2',floor:'#b8875a',cap:5},
  {name:'トロフィールーム', wall:'#2c4a7a',wall2:'#1d355e',floor:'#8a5a33',cap:6},
  {name:'選手寮の広い部屋', wall:'#3a3f4b',wall2:'#2a2e38',floor:'#6b4a2e',cap:7},
  {name:'高層マンションの部屋',wall:'#1b2a44',wall2:'#0f1a2e',floor:'#3a2a1e',cap:8},
  {name:'豪邸の殿堂ルーム', wall:'#4a1d1d',wall2:'#2e0f0f',floor:'#5a3a12',cap:10},
];
/* 階級：成長ステージ（舞台）と同じレベルで昇格する、選手としての格 */
const RANKS=['ビギナー','ルーキー','プレイヤー','レギュラー','エース','プロ','スーパースター','レジェンド'];
const RANK_COL=['#8D939D','#36A269','#398BDC','#9062D0','#DF9634','#E34F4F','#24B9DF','#D4A52D'];
const rankTag=(L,cls)=>`<span class="${cls||'ranktag'}" style="background:${RANK_COL[stageOf(L)]}">${rankOf(L)}</span>`;
const rankOf=L=>RANKS[stageOf(L)];
/* メダル：ノーマル→ブロンズ→シルバー→ゴールド→プラチナ→ダイヤ */
const MEDALS=[{name:'ノーマル',k:'beg'},{name:'ブロンズ',k:'brz'},{name:'シルバー',k:'slv'},{name:'ゴールド',k:'gld'},{name:'プラチナ',k:'plt'},{name:'ダイヤ',k:'dia'}];
/* 能力ランク（S〜G）。数値の帯ごとにメダルの色 */
function grade(r){
  const t=[[90,'S',5],[80,'A',4],[70,'B',3],[60,'C',2],[55,'D',1],[50,'E',1],[45,'F',0],[0,'G',0]].find(x=>r>=x[0]);
  return {g:t[1],m:MEDALS[t[2]],next:r>=90?null:[90,80,70,60,55,50,45].reverse().find(x=>x>r)};
}
const gradeTag=r=>{const G=grade(r);return `<b class="grade ${G.m.k}">${G.g}</b>`};
/* 二つ名：分野ごとに8段階。能力の分野は 能力ランク（G〜S）と同じ段階、練習の分野は その練習の回数で上がる */
const NICK_STEPS=[0,3,7,15,25,40,60,100];
const NICKS=[
  {id:'lift',name:'リフティング',ic:'🔁',grp:'lift',t:['リフティング見習い','ボールバウンサー','リフティング上手','リフティング名人','テクニシャン','ボールマスター','空中の魔術師','リフティング神']},
  {id:'dribble',name:'ドリブル',ic:'⚡',stat:'dribble',t:['ドリブル見習い','ボール運び上手','ドリブラー','スーパードリブラー','ドリブルスター','ドリブル忍者','突破の魔術師','ドリブルレジェンド']},
  {id:'speed',name:'スピード',ic:'💨',stat:'speed',t:['かけっこ初心者','かけっこ上手','スプリンター','快速ランナー','スピードスター','疾風ランナー','稲妻ランナー','光速の覇者']},
  {id:'agility',name:'アジリティ',ic:'🌀',stat:'agility',t:['アジリティ見習い','ステップ上手','クイックステッパー','切り返し名人','俊敏ファイター','ターンの達人','残像ステップ','神速ステップ']},
  {id:'power',name:'パワー',ic:'💥',stat:'power',t:['パワー見習い','力もち','パワーファイター','タフファイター','パワーエース','怪力ファイター','鋼の戦士','パワーレジェンド']},
  {id:'stamina',name:'スタミナ',ic:'❤️',stat:'stamina',t:['スタミナ見習い','元気ランナー','持久力ファイター','タフランナー','無限ランナー','鉄人','不屈の鉄人','無限の心臓']},
  {id:'balance',name:'バランス',ic:'🧘',stat:'balance',t:['バランス見習い','ふんばり上手','体幹ファイター','ぶれない体','当たり負け知らず','鉄の体幹','不動の軸','体幹レジェンド']},
  {id:'kick',name:'キック力',ic:'🦵',stat:'kick',t:['キック見習い','キッカー','パワーキッカー','ロングキッカー','キャノンキッカー','弾丸キッカー','雷撃キャノン','キックの覇者']},
  {id:'shoot',name:'シュート',ic:'🥅',menus:['shoot','target'],t:['シュート見習い','ゴールチャレンジャー','シューター','ゴールハンター','ストライカー','エースストライカー','ゴールの魔術師','ゴールレジェンド']},
  {id:'pass',name:'パス',ic:'🤝',menus:['pass','wall_1t','long_kick'],t:['パス見習い','パス上手','パサー','チャンスメーカー','プレーメーカー','アシストマスター','ピッチの司令塔','パスの魔術師']},
  {id:'touch',name:'トラップ・タッチ',ic:'🦶',stat:'touch',t:['トラップ見習い','ボールキャッチャー','トラッパー','コントロール名人','ファーストタッチ職人','トラップマスター','吸い付く足','タッチの魔術師']},
  {id:'df',name:'ディフェンス',ic:'🛡️',grp:'df',t:['守備見習い','守備ファイター','ディフェンダー','ボールハンター','守備職人','鉄壁ディフェンダー','ピッチの番人','伝説の守護者']},
  {id:'iq',name:'判断力',ic:'🧠',stat:'iq',t:['ひらめき見習い','観察上手','判断上手','ゲームリーダー','戦術家','ピッチの頭脳','先読みの達人','天才司令塔']},
  {id:'team',name:'チームワーク',ic:'🏟️',grp:'game',t:['仲間づくり見習い','応援マスター','チームプレイヤー','ムードメーカー','チームの支え','頼れるリーダー','キャプテン','絆のレジェンド']},
];
const GRADE_IDX={G:0,F:1,E:2,D:3,C:4,B:5,A:6,S:7};
function nickOf(s,N){
  if(N.stat){const v=rt(s,N.stat), i=GRADE_IDX[grade(v).g], nx=grade(v).next;return {i,t:N.t[i],cur:v,next:nx,unit:''}}
  const n=s.logs.filter(l=>!l.rest&&(N.grp?(menuOf(l.menu)||{}).grp===N.grp:N.menus.includes(l.menu))).length;
  let i=0; NICK_STEPS.forEach((x,j)=>{if(n>=x)i=j});
  return {i,t:N.t[i],cur:n,next:NICK_STEPS[i+1]??null,unit:'回'};
}
/* 二つ名が上がったものを調べる（初めては記録だけ） */
function nickUps(){
  const first=!S.nick; S.nick=S.nick||{}; const ups=[];
  NICKS.forEach(N=>{const x=nickOf(S,N);if(!first&&x.i>(S.nick[N.id]??0))ups.push({N,x});S.nick[N.id]=Math.max(x.i,S.nick[N.id]??0)});
  return ups;
}
/* 練習メニューの熟練度：同じメニューを続けた回数でメダルが上がる */
const MASTERY=[1,3,7,15,30,50];
function mastery(s,id){
  const n=s.logs.filter(l=>l.menu===id).length; let i=-1; MASTERY.forEach((x,j)=>{if(n>=x)i=j});
  return {n,i,m:i>=0?MEDALS[i]:null,next:MASTERY[i+1]||null};
}
const medalTag=(M,small)=>M.m?`<span class="medal ${M.m.k}${small?' sm':''}">${M.m.name}</span>`:'';

/* 画像（img/m1_3.png など）が あれば それを、なければ コードの イラストを ひょうじ */
/* ===== AIイラストのキャラ（選んで使う） ===== */
const AVATARS=[
  {id:'idea-1',name:'ツンツン',sex:'m'},{id:'idea-2',name:'ブロンド',sex:'m'},{id:'idea-3',name:'メガネ',sex:'m'},
  {id:'idea-4',name:'あか髪',sex:'m'},{id:'idea-5',name:'ぎん髪',sex:'m'},
  {id:'idea-6',name:'ポニーテール',sex:'f'},{id:'idea-7',name:'ロング',sex:'f'},{id:'idea-8',name:'ふわふわ',sex:'f'},
  {id:'idea-9',name:'みつあみ',sex:'f'},{id:'idea-10',name:'おだんご',sex:'f'},
];
/* ステージ別の絵（img/chars/idea-1_3.png など）があればそれを、なければ基本の絵を使う。足元に装備中のボール */
function avatarView(c,L,i){
  const B=c.ballT||BALLS[0], u='av'+(UID++), O='stroke="#3d2b24" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const vb=B.fire?'100 150 80 76':'136 184 44 44';
  const av=`<div class="avwrap"><img class="avimg" src="img/chars/${c.avatar}_${i+1}.webp" onerror="this.onerror=null;this.src='img/chars/${c.avatar}.webp';this.parentNode.classList.add('base')" alt="">`;
  if(B.img)return av+`<img class="avball" src="${B.img}" alt=""></div>`;
  return av+
    `<svg class="avball ${B.fire?'fire':''}" viewBox="${vb}"><defs><filter id="${u}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${ballSVG(B,u,O)}</svg></div>`;
}
/* マイキャラは AIイラストのキャラだけ（自分で作るキャラは廃止） */
function charView(c,L,i){
  return avatarView({...c,avatar:c.avatar||defaultAvatar(c)},L,i);
}
const defaultAvatar=c=>c&&c.sex==='f'?'idea-6':'idea-1';
/* a:[左うで,右うで]の角度  g:[左あし,右あし]の角度  y:ジャンプ  ball:ボールの位置 */
let UID=0;
function patSVG(c,u,col,c2){return [``,
    `<rect x="78" y="110" width="7" height="60" fill="${c2}"/><rect x="93" y="110" width="7" height="60" fill="${c2}"/><rect x="108" y="110" width="7" height="60" fill="${c2}"/><rect x="123" y="110" width="7" height="60" fill="${c2}"/>`,
    `<rect x="60" y="126" width="80" height="6" fill="${c2}"/><rect x="60" y="139" width="80" height="6" fill="${c2}"/><rect x="60" y="152" width="80" height="6" fill="${c2}"/>`,
    `<rect x="100" y="110" width="40" height="60" fill="${c2}"/>`,
    `<path d="M68 112 L84 112 L136 166 L120 166Z" fill="${c2}"/>`,
    `<path d="M104 112 L88 138 L101 138 L90 168 L118 128 L104 128 L116 112Z" fill="${c2}"/>`,
    `<rect x="60" y="110" width="80" height="60" fill="url(#${u}k)"/>`,
    `<g fill="${c2}" font-size="10" font-family="sans-serif"><text x="76" y="132">★</text><text x="112" y="128">★</text><text x="92" y="146">★</text><text x="118" y="152">★</text><text x="74" y="158">★</text></g>`,
    `<path d="M60 170 L60 150 Q66 140 70 150 Q74 130 82 146 Q88 126 96 144 Q102 122 108 142 Q116 128 120 148 Q128 136 132 152 L140 150 L140 170Z" fill="${c2}"/>`][c.pattern]||""}
function ballSVG(B,u,O){
  let h='';
  if(B.glow) h+=`<circle cx="158" cy="206" r="20" fill="${B.glow}" opacity=".5" filter="url(#${u}g)"/>`;
  if(B.fire) h+=`<g filter="url(#${u}g)"><path d="M146 200 Q120 196 102 178 Q122 186 128 180 Q116 170 110 152 Q132 172 148 192Z" fill="${B.fire}" opacity=".9"/></g>`;
  h+=`<circle cx="158" cy="206" r="15" fill="${B.base}" ${O}/><path d="M158 199 l6.5 4.7 -2.5 7.6 h-8 l-2.5 -7.6z" fill="${B.pat}"/><path d="M158 199 v-8 M164.5 203.7 l7.5 -2.5 M162 211.3 l4.5 6.5 M154 211.3 l-4.5 6.5 M151.5 203.7 l-7.5 -2.5" stroke="${B.pat}" stroke-width="2"/>`;
  return h;
}
function itemSVG(cat,it){
  const u='i'+(UID++), O='stroke="#3d2b24" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const glow=`<filter id="${u}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  if(cat==='ball') return `<svg viewBox="${it.fire?'100 150 80 76':it.glow?'134 182 48 48':'140 188 36 36'}"><defs>${glow}</defs>${ballSVG(it,u,O)}</svg>`;
  if(cat==='boot'){const col=it.col||norm(S.c).bootCol, acc=it.acc;
    return `<svg viewBox="70 194 36 28"><defs>${glow}</defs>${it.id==='s5'?`<ellipse cx="88" cy="210" rx="16" ry="9" fill="#ffd84a" opacity=".5" filter="url(#${u}g)"/>`:''}<path d="M75 212 Q75 203 88 203 L98 205 Q101 213 97 216 L78 216 Q75 216 75 212Z" fill="${col}" ${O}/><path d="M80 216 h2 M86 216 h2 M92 216 h2" stroke="#999" stroke-width="2"/>${acc?`<path d="M80 209 L96 206.5" stroke="${acc}" stroke-width="2.5" stroke-linecap="round"/>`:''}</svg>`}
  if(cat==='kit'){const c=it.pattern!=null?{color:it.color,color2:it.color2,pattern:it.pattern,num:norm(S.c).num}:norm(S.c), col=c.color, c2=c.color2;
    const sl=`<path d="M78 121 L58 130 L63 148 L74 144Z" fill="${col}" ${O}/><path d="M60 142 L74 138" stroke="${c2}" stroke-width="3"/>`;
    return `<svg viewBox="52 108 96 62"><defs><linearGradient id="${u}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="${c2}"/></linearGradient><clipPath id="${u}t"><path d="M76 120 Q100 112 124 120 L132 160 Q100 166 68 160Z"/></clipPath></defs>
      ${sl}${MIR(sl)}<path d="M76 120 Q100 112 124 120 L132 160 Q100 166 68 160Z" fill="${col}"/><g clip-path="url(#${u}t)">${patSVG(c,u,col,c2)}</g>
      <path d="M76 120 Q100 112 124 120 L132 160 Q100 166 68 160Z" fill="none" ${O}/><path d="M88 116 L100 131 L112 116" fill="#0a1124" stroke="${c2==='#ffffff'?'#fff':c2}" stroke-width="4" stroke-linejoin="round"/>
      <text x="100" y="155" text-anchor="middle" font-size="${String(c.num).length>2?16:18}" font-weight="800" fill="#fff" stroke="rgba(0,0,0,.45)" stroke-width="1.2" paint-order="stroke" font-family="sans-serif">${c.num}</text></svg>`}
  return '';
}
function itemIcon(cat,it){
  if(it.img)return `<img class="itimg" src="${it.img}" alt="${esc(it.name)}">`;
  if(cat==='bg'){const L=lv(S.xp).L;return `<div class="bgicon" style="background:${it.bg||STAGES[stageOf(L)].bg}">${it.bg?'':'<span>ステージ</span>'}</div>`}
  return itemSVG(cat,it);
}
function weapon(s){let best=null,v=0;for(const x of SPORT.stats){if(s.stats[x.id]>v){v=s.stats[x.id];best=x.name}}return best}
const POS_SHORT={'ウイング':'WG','トップ下':'OMF','ストライカー':'ST','ボランチ':'DMF','サイドバック':'SB','見習い':'—'};
function cardView(s,L,i,opt={}){
  const st=STAGES[i], c=dressed(s,opt.over), lk=opt.locked;
  const bgi=BGS.find(x=>x.id===({...wear(s),...(opt.over||{})}).bg);
  const bgStyle=bgi&&bgi.bg?`background-image:${bgi.bg}`:`background-image:${stageImg(i)},${st.bg}`;
  return `<div class="pc s${i} ${opt.mini?'mini':''} ${lk?'locked':''}">
    <div class="pc-bg" style="${bgStyle}"></div><div class="pc-fx"></div>
    <div class="pc-num ${String(c.num).length>2?'n3':''}">${c.num}</div>
    <div class="pc-char">${charView(c,L,i)}</div>
    <div class="pc-ovr"><b>${lk?'?':ovr(s)}</b><span>${lk?'':jobOf(s).short}</span></div>
    <div class="pc-stage">${st.name}</div>
    <div class="pc-plate">${lk?`<b>Lv.${st.lv}で解放</b>`:`<b>${esc(c.name)}</b>${!opt.mini&&weapon(s)?`<i>ぶき：${weapon(s)}</i>`:''}`}</div>
    <div class="pc-frame"></div>
  </div>`;
}

/* ===== キャラを選ぶ画面（イラストのキャラ・名前・背番号・年齢） ===== */
/* 背番号（1〜999。全角数字も読み取る） */
const NUM_MIN=1, NUM_MAX=999;
function numText(v){return String(v==null?'':v).replace(/[０-９]/g,d=>String.fromCharCode(d.charCodeAt(0)-0xFEE0)).replace(/[^0-9]/g,'').slice(0,3)}
function parseNum(v){const t=numText(v),n=t===''?NaN:+t;return n>=NUM_MIN&&n<=NUM_MAX?n:null}
let ed=null, edPose=0;
function edPreview(){return avatarView(norm(ed),STAGES[edPose].lv,edPose)}
function editView(){
  if(!ed.avatar)ed.avatar=defaultAvatar(ed);
  return `<div class="edtop">
    <div class="edprev">${edPreview()}</div>
    <div class="chips" style="margin-bottom:6px"><span class="sub" style="align-self:center">成長：</span>${STAGES.map((r,i)=>`<button class="chip mini ${i===edPose?'on':''}" data-ep="${i}">${i+1}</button>`).join('')}</div>
  </div>
  <div class="wrap">
    <div class="card"><h3>キャラクターを選ぶ</h3><p class="sub" style="margin:4px 0 10px">好きな選手を選んでね。レベルが上がると、すがたが成長していくよ</p>
      <div class="avgrid">${AVATARS.map(A=>`<button class="avopt ${ed.avatar===A.id?'on':''}" data-av="${A.id}"><img src="img/chars/${A.id}.webp" alt=""><span>${A.name}</span></button>`).join('')}</div></div>
    <div class="card"><h3>名前</h3><input type="text" id="cname" maxlength="10" placeholder="名前を入力" value="${esc(ed.name||'')}" style="margin-top:8px"></div>
    <div class="card"><h3>背番号</h3><p class="sub" style="margin:4px 0 8px">${NUM_MIN}〜${NUM_MAX}の好きな番号を入れてね</p>
      <div class="row numrow"><button class="chip" data-nd="-1" aria-label="1つ減らす">−</button><input type="text" id="cnum" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="10" aria-label="背番号" value="${esc(numText(ed.num))}"><button class="chip" data-nd="1" aria-label="1つ増やす">＋</button></div></div>
    <div class="card"><h3>年齢</h3><p class="sub" style="margin:4px 0 8px">年齢によって、伸びやすい能力が変わるよ</p>
      <div class="row" style="justify-content:center"><button class="chip" data-age="-1">−</button><span class="big" style="min-width:80px">${ed.age}さい</span><button class="chip" data-age="1">＋</button></div></div>
    <div class="row"><button class="btn ghost" id="rand" style="flex:1">おまかせ</button><button class="btn gold" id="edok" style="flex:2">${S?'決定':'このキャラで始める'}</button></div>
    ${S||profMeta().list.length>1?'<button class="btn ghost" id="edcancel" style="margin-top:14px;font-size:15px">キャンセル</button>':''}
  </div>`;
}
function bindEdit(){
  const app=document.getElementById('app');
  const re=()=>{const y=window.scrollY;render();window.scrollTo(0,y)};
  const pv=()=>{app.querySelector('.edprev').innerHTML=edPreview()};
  app.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{const v=b.dataset.av;ed.avatar=v;ed.sex=AVATARS.find(x=>x.id===v).sex;re()});
  app.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>{edPose=+b.dataset.ep;re()});
  app.querySelectorAll('[data-age]').forEach(b=>b.onclick=()=>{ed.age=Math.min(18,Math.max(6,(ed.age||10)+ +b.dataset.age));re()});
  const nm=document.getElementById('cname'); if(nm) nm.oninput=()=>{ed.name=nm.value};
  const nb=document.getElementById('cnum');
  if(nb){
    const put=()=>{const t=numText(nb.value);if(nb.value!==t)nb.value=t;const n=parseNum(t);ed.num=n==null?'':n;pv()};
    nb.oninput=e=>{if(!e.isComposing)put()};   // 日本語入力の変換中は 待つ
    nb.oncompositionend=put;
    nb.onfocus=()=>nb.select();
    app.querySelectorAll('[data-nd]').forEach(b=>b.onclick=()=>{nb.value=Math.min(NUM_MAX,Math.max(NUM_MIN,(+numText(nb.value)||0)+ +b.dataset.nd));put()});
  }
  document.getElementById('rand').onclick=()=>{const A=AVATARS[Math.floor(Math.random()*AVATARS.length)];ed.avatar=A.id;ed.sex=A.sex;re()};
  document.getElementById('edok').onclick=()=>{
    const name=(ed.name||'').trim();
    if(!name){re();dialog({icon:'✏️',title:'名前を入力してね',msg:'名前を入れてから始めよう。'});return}
    const num=parseNum(ed.num);
    if(num==null){re();dialog({icon:'👕',title:'背番号を入力してね',msg:`${NUM_MIN}〜${NUM_MAX}の番号を入れてから始めよう。`});return}
    ed.name=name;ed.num=num;
    if(!S) S={c:ed,xp:0,stats:freshStats(),best:{},logs:[],titles:[],eq:null,menuV:2};
    else S.c=ed;
    const isNew=!S.tut;ed=null;save();go('home');if(isNew)showTutorial();
  };
  const cc=document.getElementById('edcancel'); if(cc) cc.onclick=()=>{ed=null;
    if(!S){const m=profMeta(), x=m.list.find(p=>p.id===m.cur); if(x&&!x.name){m.list=m.list.filter(p=>p!==x)} m.cur=m.list[0].id; saveMeta(m); KEY=profKey(m.cur); load(); tab='settings'; render(); return}
    go('settings')};
}

/* ===== 画面 ===== */
function render(){
  const app=document.getElementById('app'), nav=document.getElementById('nav');
  if(!S||tab==='edit'){
    if(!ed){ed=norm(S?{...S.c}:{name:''});edPose=0}
    nav.classList.add('hide');app.innerHTML=editView();bindEdit();return;
  }
  nav.classList.remove('hide');
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
  if(S)wear(S);
  app.innerHTML={timer:timerView,status:statusView,home:homeView,practice:practiceView,skill:titlesView,log:logView,settings:settingsView,shop:shopView,wardrobe:wardrobeView,report:reportView}[tab]();
  if(tab==='timer')bindTimer();
  if(tab==='shop')bindShop();
  if(tab==='wardrobe')bindWardrobe();
  if(tab==='report')bindReport();
  if(tab==='home'){const co=document.getElementById('chestopen');if(co)co.onclick=openChest;if(S.recapPending&&!document.getElementById('ov').classList.contains('show'))setTimeout(showRecap,300)}
  if(tab==='home'){const pr=document.getElementById('pread');if(pr)pr.onclick=()=>{const g=S.pmsg.gift||0;S.pmsg.read=true;if(g)S.coin=(S.coin||0)+g;save();render();if(g)dialog({icon:'🪙',title:`コイン +${g}`,msg:'おうちの人からのごほうび！'})}}
  if(tab==='log')app.querySelectorAll('[data-cal]').forEach(b=>b.onclick=()=>{calOff=Math.min(0,calOff+ +b.dataset.cal);const y=window.scrollY;render();window.scrollTo(0,y)});
  if(tab==='practice')bindPractice();
  if(tab==='skill'){app.querySelectorAll('[data-sg]').forEach(b=>b.onclick=()=>{sgrp=b.dataset.sg;const y=window.scrollY;render();window.scrollTo(0,y)});
    app.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{S.eq=b.dataset.eq;save();render()});
    app.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>{const j=JOBS.find(x=>x.id===b.dataset.job);if((S.job||'none')===j.id)return;dialog({icon:'⚽',title:`「${j.name}」に転職する？`,msg:'職業に合った能力が伸びやすくなるよ。いつでも転職し直せます。',ok:'転職する',cancel:'やめる'}).then(y=>{if(y){S.job=j.id;save();render()}})})}
  if(tab==='home'){const r=document.getElementById('rest');if(r)r.onclick=doRest;
    app.querySelectorAll('[data-bp]').forEach(b=>b.onclick=()=>allot(b.dataset.bp))}
  window.scrollTo(0,0);
}

function recoverHP(){
  if(S.hp==null||!S.hpDay){S.hp=S.hp??100;S.hpDay=today()}
  if(S.hpDay!==today()){const d=Math.round((new Date(today())-new Date(S.hpDay))/864e5);S.hp=Math.min(100,S.hp+40*Math.max(1,d));S.hpDay=today()}
}
function weekKey(){const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function boss(){
  const w=weekKey();
  if(!S.boss||S.boss.week!==w){
    const idx=(S.bossN||0)%BOSSES.length, B=BOSSES[idx], m=menuOf(B.menu), b=S.best[B.menu];
    const target=b==null?B.def:m.lower?Math.round(b*0.97*10)/10:Math.min(m.max||9999,Math.max(b+1,Math.ceil(b*1.1)));
    S.boss={week:w,idx,target,beaten:false};S.bossN=(S.bossN||0)+1;save();
  }
  return S.boss;
}
/* ===== 練習ノート：ホームでそのまま書いて、きろくで読み返す =====
   文章は練習の記録（S.logs の menu:'note'）に note:{good,bad,next} として端末の中だけに保存する。
   ホームから書くのは1日1冊（2回目からは書き足し。EXPは最初の1回だけ） */
const NOTE_MIN=5, NOTE_MAX=300;
const NOTE_F=[['good','今日できたこと','例：リフティングが10回できた'],['bad','むずかしかったこと','例：左足のパスがずれた'],['next','次にやること・コーチに言われたこと','例：ボールをよく見てから、ける']];
let noteTmp=null, noteAll=false;   // noteTmp＝書きかけ（まちがえて閉じても消えない）
const noteOf=l=>{const n=l&&l.note;return n&&typeof n==='object'&&NOTE_F.some(([k])=>n[k])?n:null};
const noteAt=d=>S.logs.find(l=>l.date===d&&l.menu==='note');
const todayNote=()=>noteAt(today());
const cleanNote=v=>{const o={};NOTE_F.forEach(([k])=>{const t=String(v[k]==null?'':v[k]).trim().slice(0,NOTE_MAX);if(t)o[k]=t});return o};
/* log＝書き直す記録（なければ新しいノート）。min＝新しいノートの練習時間。date＝新しいノートの日付 */
function openNote(log,min=NOTE_MIN,date=today()){
  if(log)date=log.date;
  const id=KEY+date, same=noteTmp&&noteTmp.id===id&&noteTmp.log===log;
  const v=same?noteTmp.v:{...(log&&noteOf(log)||{})};
  noteTmp={id,log,v};
  const box=document.getElementById('ovbox');
  box.innerHTML=`<div class="notebook"><h2 style="font-size:22px">📓 練習ノート</h2><p class="sub" style="margin:0 0 10px">${date.slice(5).replace('-','/')}　1つだけでもOK！</p>
    ${NOTE_F.map(([k,t,ph])=>`<label><b>${t}</b><textarea data-note="${k}" rows="2" maxlength="${NOTE_MAX}" placeholder="${ph}">${esc(v[k]||'')}</textarea></label>`).join('')}
    <p class="sub" id="notemsg" style="color:#d33;min-height:1.4em;margin:4px 0"></p>
    <button class="btn gold" id="noteok">${log?'保存する':`書いて記録する　+${min*2} EXP`}</button><button class="btn ghost" id="noteno" style="margin-top:10px">とじる</button></div>`;
  document.getElementById('ov').classList.add('show');
  box.querySelectorAll('[data-note]').forEach(t=>t.oninput=()=>{v[t.dataset.note]=t.value});
  document.getElementById('noteno').onclick=closeOv;
  document.getElementById('noteok').onclick=()=>{if(!saveNote(v,log,min,date))document.getElementById('notemsg').textContent='どれか1つ書いてみよう'};
}
function saveNote(v,log,min=NOTE_MIN,date=today()){
  const n=cleanNote(v); if(!Object.keys(n).length)return false;
  noteTmp=null; closeOv();
  if(log){log.note=n;save();const y=window.scrollY;render();window.scrollTo(0,y);return true}
  const keep=draft.menu==='note'?{menu:null,min:5,rec:''}:draft;   // ほかの練習の書きかけは残す
  draft={menu:'note',min,rec:'',note:n,date}; doPractice(); draft=keep;
  return true;
}
const openTodayNote=()=>openNote(todayNote());
const editNote=i=>{if(S.logs[i])openNote(S.logs[i])};
function notesCard(){
  const L=S.logs.map((l,i)=>({l,i})).filter(x=>noteOf(x.l));
  const t=todayNote(), show=noteAll?L:L.slice(0,3);
  return `<div class="card"><h3>📓 練習ノート <span class="sub">${L.length}回</span></h3>
    ${show.map(({l,i})=>`<div class="noteitem"><div class="row" style="justify-content:space-between"><b class="noted">${l.date.replace(/-/g,'/')}</b><button class="chip mini" onclick="editNote(${i})">書き直す</button></div>
      ${NOTE_F.filter(([k])=>noteOf(l)[k]).map(([k,n])=>`<p><small>${n}</small>${esc(noteOf(l)[k])}</p>`).join('')}</div>`).join('')||'<p class="sub" style="margin:6px 0">まだノートがないよ。今日の練習をふりかえって書いてみよう</p>'}
    ${L.length>3?`<button class="btn ghost" style="font-size:15px;margin-top:10px" onclick="noteAll=!noteAll;const y=scrollY;render();scrollTo(0,y)">${noteAll?'少なくする':`全部見る（${L.length}回）`}</button>`:''}
    <button class="btn ghost" style="font-size:15px;margin-top:10px" onclick="openTodayNote()">${t?'今日のノートに書き足す':'今日のノートを書く'}</button></div>`;
}
function questCard(){
  const d=today(), done=(S.qd&&S.qd[d])||[];
  return `<div class="card"><h3>📜 今日のクエスト <span class="sub">${done.length}/3</span></h3>
    ${quests(d).map(q=>q.id==='q9'?`<button class="quest questbtn ${done.includes(q.id)?'done':''}" onclick="openTodayNote()"><span>${done.includes(q.id)?'✔':'□'}</span><u>${q.t}</u><em>${done.includes(q.id)?'読む・書き足す ›':'+30 EXP・🪙20　書く ›'}</em></button>`:`<div class="quest ${done.includes(q.id)?'done':''}"><span>${done.includes(q.id)?'✔':'□'}</span>${q.t}<em>+30 EXP・🪙20</em></div>`).join('')}
    <p class="sub" style="margin:6px 0 0">3つ全部クリアで 🪙50 ボーナス！</p></div>`;
}
function bossCard(){
  const B=boss(), D=BOSSES[B.idx], m=menuOf(D.menu);
  return `<div class="card bosscard ${B.beaten?'beaten':''}"><h3>⚔️ 今週のライバル</h3>
    <div class="row" style="margin-top:8px"><span class="bossic">${D.ic}</span><div><b style="font-size:18px">${D.name}</b>
    <p class="sub" style="margin:4px 0 0">撃破条件：${m.name}の記録で <b style="color:var(--ink)">${B.target}${m.unit}${m.lower?' 以内':' 以上'}</b></p></div></div>
    <p class="sub" style="margin:8px 0 0">${B.beaten?'🎉 撃破済み！ 来週は新しいライバルが登場するよ':'ほうしゅう：100 EXP・🪙150'}</p></div>`;
}
/* ===== 練習場所ごとのライバルとストーリー =====
   新しい場所に着くとライバルが登場。その場所で練習を重ね、能力を上げると勝てる（勝つとトロフィー） */
const PLACE_RIVALS=[
  {name:'庭に来たネコ「ミケ」',ic:'🐈',need:3,stat:'touch',v:45,intro:'庭にネコのミケがやってきた！ ボールにじゃれついて離れない…。やさしいボールタッチで、ミケからボールを守ろう！',win:'ミケはボールをあきらめて、日なたでお昼寝を始めた。「庭の練習はばっちりだね！」とボルト。'},
  {name:'公園のヌシ「ケンタ」',ic:'🧢',need:5,stat:'dribble',v:50,intro:'近所の公園には、年上のケンタがいる。「ここでボールをけりたいなら、オレを抜いてみな！」',win:'「…やるじゃん。また一緒にやろうぜ！」ケンタが笑って手を出した。初めてのサッカー仲間だ！'},
  {name:'芝生のスピード王「ハヤテ」',ic:'💨',need:6,stat:'speed',v:55,intro:'大きな公園の芝生で、風のように走る子がいる。ハヤテだ。「かけっこで勝負しよう！」',win:'ゴールまで競り合って、ついにハヤテに勝った！「次は負けないからな！」'},
  {name:'河川敷のキャノン「ゴウ」',ic:'🎯',need:7,stat:'kick',v:58,intro:'夕焼けの河川敷。ドーン！と土手まで届くシュートを打つゴウ。「キック勝負だ。オレより強いボールをけってみろ！」',win:'キミのシュートがゴウのシュートより遠くへ！「…すげえ。オマエ、本物だな」'},
  {name:'6年生キャプテン「タイガ」',ic:'🐯',need:8,stat:'iq',v:60,intro:'小学校のグラウンドには、チームをまとめる6年生のタイガ。「サッカーは頭も使うんだ。オレの守備、読めるか？」',win:'タイガの動きを読んで、スルーパスが通った！「いい判断だ。チームに必要な選手だよ」'},
  {name:'ナイターの魔術師「ルカ」',ic:'🌙',need:9,stat:'agility',v:64,intro:'照明に照らされたフットサルコート。くるくると相手をかわすルカ。「ボクのステップについてこられる？」',win:'ルカの切り返しに、最後までついていけた！「キミとならもっとうまくなれそう」'},
  {name:'トレセンのエース「ソラ」',ic:'⭐',need:10,stat:'balance',v:66,intro:'きれいな天然芝のピッチ。選ばれた選手だけが集まる場所で、エースのソラが待っていた。「ここからが本当の勝負だよ」',win:'ぶつかり合いでも倒れずに、ソラからボールをうばった！「…キミが新しいエースだ」'},
  {name:'世界の壁「レオン」',ic:'👑',need:12,stat:'ovr',v:72,intro:'満員のスタジアム。大歓声の中、世界中で活躍するレオンが立ちはだかる。「キミの全部を見せてくれ」',win:'スタジアムがゆれるほどの大歓声！ キミはついに世界の壁をこえた。伝説の始まりだ！'},
];
/* 練習場所のライバルの絵：img/rivals/rival-1〜8.webp（読めないときは絵文字にもどす） */
const rivalImg=(i,cls='rvimg')=>`<img class="${cls}" src="img/rivals/rival-${i+1}.webp" alt="" onerror="this.replaceWith(document.createTextNode('${PLACE_RIVALS[i].ic}'))">`;
const prVal=(s,R)=>R.stat==='ovr'?ovr(s):rt(s,R.stat);
const prStat=R=>R.stat==='ovr'?'総合':statName(R.stat);
const nonRest=s=>s.logs.filter(l=>!l.rest).length;
function placeRival(){
  const i=stageOf(lv(S.xp).L);
  if(!S.place||S.place.i!==i)S.place={i,from:nonRest(S),beaten:false};
  const R=PLACE_RIVALS[i], cnt=Math.max(0,nonRest(S)-S.place.from), val=prVal(S,R);
  return {i,R,cnt,val,beaten:S.place.beaten};
}
/* 練習のたびに勝てたか調べる */
function placeCheck(notes){
  const P=placeRival(); if(P.beaten||P.cnt<P.R.need||P.val<P.R.v)return 0;
  S.place.beaten=true; S.placeWins=S.placeWins||[]; if(!S.placeWins.includes(P.i))S.placeWins.push(P.i);
  notes.push(`${rivalImg(P.i,'rvmini')}⚔️ <b>${P.R.name}</b> に勝った！ 🎖️ トロフィーが部屋に飾られたよ`);
  notes.push(`💬 ${P.R.win}`);
  return 200;
}
function placeRivalCard(){
  const P=placeRival(), R=P.R, a=Math.min(1,P.cnt/R.need), b=Math.min(1,(P.val-40)/Math.max(1,R.v-40));
  return `<div class="card prcard ${P.beaten?'beaten':''}"><h3>📍 ${STAGES[P.i].name}のライバル</h3>
    <div class="row" style="margin-top:8px;align-items:flex-start"><span class="bossic rvwrap">${rivalImg(P.i)}</span><div style="flex:1"><b style="font-size:17px">${R.name}</b>
    <p class="prstory">${P.beaten?R.win:R.intro}</p></div></div>
    ${P.beaten?`<p class="sub" style="margin:6px 0 0">🎖️ 勝利！ 次の場所（${STAGES[P.i+1]?STAGES[P.i+1].name+'・Lv.'+STAGES[P.i+1].lv:'もうない！ 最高の選手だ'}）で新しいライバルが待ってるよ</p>`
    :`<div class="prneed"><span>ここで練習 ${Math.min(P.cnt,R.need)}/${R.need}回</span><i><b style="width:${a*100}%"></b></i></div>
      <div class="prneed"><span>${prStat(R)} ${P.val}/${R.v}</span><i><b style="width:${Math.max(0,b)*100}%"></b></i></div>
      <p class="sub" style="margin:6px 0 0">ほうしゅう：🪙200・🎖️トロフィー</p>`}</div>`;
}
/* 部屋に届く家具・飾り（レベルの節目で1つずつ。絵は img/room/deco-N.webp）。at：rug＝足元／wall＝壁／floor＝床 */
const DECOS=[{lv:3,name:'サッカーボールのラグ',at:'rug'},{lv:5,name:'ミニゴール',at:'floor'},{lv:7,name:'金のスパイクの台',at:'floor'},{lv:9,name:'チームの旗',at:'wall'},
  {lv:12,name:'ボールのかご',at:'floor'},{lv:14,name:'優勝旗',at:'floor'},{lv:17,name:'王冠のガラスケース',at:'floor'},{lv:20,name:'光る翼のオブジェ',at:'wall'},
  {lv:24,name:'サイン入りユニフォームの額',at:'wall'},{lv:30,name:'金のトロフィーの噴水',at:'floor'}].map((d,k)=>({...d,img:`img/room/deco-${k+1}.webp`}));
const decosAt=L=>DECOS.filter(d=>L>=d.lv);
/* 部屋に飾るもの（練習でもらったものが増えていく） */
function roomItems(s){
  const L=lv(s.xp).L, R=ROOMS[stageOf(L)], days=practiceDays(s);
  const trophies=[];
  (s.placeWins||[]).forEach(k=>trophies.push({ic:'🎖️',img:'badge-1',t:`${PLACE_RIVALS[k].name}に勝利`}));
  // 週のライバルは、勝った回数が増えるほど豪華なトロフィーに（銅→銀→金→プラチナ→優勝カップ）
  for(let k=0;k<(s.bossWins||0);k++)trophies.push({ic:'🏆',img:'trophy-'+(k<3?1:k<10?2:k<20?3:k<40?4:5),t:`ライバル撃破（${k+1}回目）`});
  [[10,'🥉','medal-1'],[30,'🥈','medal-2'],[60,'🥇','medal-3'],[100,'👑','crown-1']].forEach(([d,ic,img])=>{if(days>=d)trophies.push({ic,img,t:`練習${d}日達成`})});
  // 棚に飾れる数は限られるので、豪華なものから先に、同じ種類は1つずつ先に並べる（重なった分は後ろへ）
  const TRO_RANK=['crown-1','trophy-5','trophy-4','trophy-3','medal-3','badge-1','trophy-2','medal-2','trophy-1','medal-1'];
  trophies.sort((a,b)=>TRO_RANK.indexOf(a.img)-TRO_RANK.indexOf(b.img));
  const seen=new Set(), first=[], rest=[]; trophies.forEach(x=>{(seen.has(x.img)?rest:first).push(x);seen.add(x.img)}); trophies.splice(0,trophies.length,...first,...rest);
  const medals=MENUS.map(m=>({m,q:mastery(s,m.id)})).filter(x=>x.q.i>=3).sort((a,b)=>b.q.i-a.q.i).map(x=>({k:x.q.m.k,t:`${x.m.name}：${x.q.m.name}`}));
  const own=(list)=>list.filter(it=>(s.inv||[]).includes(it.id)&&it.img);
  return {R,trophies,medals,balls:own(BALLS),boots:own(BOOTS),kits:own(KITS),posters:STAGES.slice(0,stageOf(L)+1)};
}
/* キャラの足元の名札：「#10 ゆか」。ボールは装備中のもの */
function nameBanner(s){
  const c=norm(s.c), B=dressed(s).ballT||BALLS[0], nm=String(c.name||''), num=parseNum(c.num);
  return `<div class="nbanner ${[...nm].length>8?'long xlong':[...nm].length>6?'long':''}"><div class="nbin">${B.img?`<img src="${B.img}" alt="" onerror="this.remove()">`:'<i>⚽</i>'}${num!=null?`<b>#${num}</b>`:''}<span>${esc(nm)}</span></div></div>`;
}
function roomView(s){
  const L=lv(s.xp).L, i=stageOf(L), X=roomItems(s), R=X.R, cap=R.cap, c=dressed(s);
  const more=(n)=>n>cap?`<em class="rmore">+${n-cap}</em>`:'';
  const bg=`url('img/room/room-${i+1}.webp'),linear-gradient(180deg,${R.wall} 0%,${R.wall2} 62%,${R.floor} 62%,${R.floor} 100%)`;
  // 飾りは部屋の下の「飾り棚」1本にまとめる（部屋の絵の窓や家具を隠さない）
  const awards=X.trophies.slice(0,cap).map(x=>`<img class="rtro" src="img/room/${x.img}.webp" alt="${x.t}" title="${x.t}" onerror="this.outerHTML='<span class=rtro>${x.ic}</span>'">`).join('')+more(X.trophies.length)
    +X.medals.slice(0,cap).map(x=>`<span class="rmedal ${x.k}" title="${x.t}"></span>`).join('')+more(X.medals.length);
  // 装備中のユニフォーム・スパイクは キャラの横の「装備中」の台に大きく飾る（棚には重ねて置かない）
  const w=wear(s), K=X.kits.find(it=>it.id===w.kit), B=X.boots.find(it=>it.id===w.boot);
  const gear=[...X.balls.slice(0,cap),...X.boots.filter(it=>it!==B).slice(0,Math.max(1,cap-1)),...X.kits.filter(it=>it!==K).slice(0,Math.max(1,cap-1))].map(it=>`<img src="${it.img}" alt="">`).join('');
  const stand=K||B?`<button class="rstand" onclick="event.stopPropagation();go('wardrobe')" aria-label="装備中のユニフォームとスパイク。着せ替えを開く">${K?`<img class="rskit" src="${K.img}" alt="${esc(K.name)}">`:''}${B?`<img class="rsboot" src="${B.img}" alt="${esc(B.name)}">`:''}</button>`:'';
  return `<div class="room r${i}" style="background-image:${bg}" onclick="roomInfo()">
    <div class="rname">🏠 ${R.name}</div>
    ${decoView(L)}
    <div class="rchar">${charView(c,L,i)}</div>
    ${stand}
    ${nameBanner(s)}
    <div class="rcase">
      <div class="rawards">${awards||'<small>トロフィー・メダルはまだない</small>'}</div>
      <div class="rgear">${gear}</div>
    </div>
  </div>`;
}
// 家具は、ラグを足元に。ほかは新しく届いたものから 壁に2つ・床に2つ（部屋の絵を隠しすぎない）
function decoView(L){
  const D=decosAt(L), rug=D.find(d=>d.at==='rug');
  const pick=at=>D.filter(d=>d.at===at).slice(-2).reverse();
  const put=(d,cls)=>`<img class="rdeco ${cls}" src="${d.img}" alt="${d.name}" onerror="this.remove()">`;
  const [w1,w2]=pick('wall'), [f1,f2]=pick('floor');
  return (rug?put(rug,'rd-rug'):'')+(w1?put(w1,'rd-wl'):'')+(w2?put(w2,'rd-wr'):'')+(f1?put(f1,'rd-fl'):'')+(f2?put(f2,'rd-fr'):'');
}
// ショップで買った背景は、ホームの部屋のうしろ（まわり）に出す。「ステージの背景」のときは何も敷かない
function roomStage(s){
  const g=BGS.find(x=>x.id===wear(s).bg);
  return g&&g.bg?`<div class="roomstage" style="background:${g.bg}">${roomView(s)}</div>`:roomView(s);
}
function roomInfo(){
  const L=lv(S.xp).L, i=stageOf(L), nx=ROOMS[i+1], X=roomItems(S), D=decosAt(L), nd=DECOS.find(d=>L<d.lv);
  const deco=`<br><br><b>届いた家具 ${D.length}/${DECOS.length}</b>`+(D.length?`<span class="rdlist">${D.map(d=>`<img src="${d.img}" alt="${d.name}" title="${d.name}">`).join('')}</span>`:'<br>')+(nd?`次は Lv.${nd.lv} で「${nd.name}」が届くよ`:'家具が全部そろった！');
  dialog({icon:'🏠',title:ROOMS[i].name,msg:`トロフィー ${X.trophies.length}個・メダル ${X.medals.length}個・ボール ${X.balls.length}個・スパイク ${X.boots.length}足<br><br>トロフィーはライバルに勝ったり、練習日数を重ねるともらえるよ。メダルは同じ練習を続けて「ゴールド」以上になると飾れるよ。${nx?`<br><br>Lv.${STAGES[i+1].lv}で「${nx.name}」に引っこし！ もっとたくさん飾れるようになるよ。`:'<br><br>最高の部屋だ！'}${deco}`});
}
/* 練習画面の上：今の練習場所に大きなマイキャラ */
function stageScene(s,compact){   // compact：練習の一覧用の低い版（スマホで一覧が早く見えるように）
  const L=lv(s.xp).L, i=stageOf(L), st=STAGES[i], nx=STAGES[i+1], c=dressed(s);
  return `<div class="scene s${i}${compact?' compact':''}" style="background-image:${stageImg(i)},${st.bg}">
    <div class="scene-place">📍 ${st.name}</div>
    <div class="scene-char">${charView(c,L,i)}</div>
    <div class="scene-foot"><b>Lv.${L}</b> ${rankTag(L)}<span>${nx?`次は「${nx.name}」Lv.${nx.lv}`:'最高の舞台！'}</span></div>
  </div>`;
}
/* はじめての人向け：最初の練習へ案内する（かんたんな練習を3つ） */
function firstCard(){
  if(S.logs.some(l=>!l.rest))return '';
  const picks=['sole_roll','lift','dash'].map(menuOf).filter(Boolean);
  return `<div class="card firstcard"><h3>🎯 はじめての練習をしよう！</h3>
    <p class="sub" style="margin:6px 0 10px">5分だけでもOK。最初の練習でボーナス（+100 EXP・🪙50・🎁宝箱）がもらえるよ！</p>
    <div class="firstpicks">${picks.map(m=>`<button onclick="draft={menu:'${m.id}',min:5,rec:''};go('practice')"><div class="mthumb">${diag(m.d)}</div><b>${m.name}</b></button>`).join('')}</div></div>`;
}
/* 次のレベルまでの進み方を ★5つで表す（体力のバーと見分けやすく）。とちゅうの星は 進んだ分だけ金色 */
function xpStars(r,n){
  const p=Math.max(0,Math.min(1,r/n))*5;
  return `<div class="xpstars" role="img" aria-label="次のレベルまで ${Math.floor(r/n*100)}%">${[0,1,2,3,4].map(k=>`<i style="--f:${Math.round(Math.max(0,Math.min(1,p-k))*100)}%">★</i>`).join('')}</div>`;
}
function homeView(){
  recoverHP();dailyCheck();
  const {L,r,n}=lv(S.xp);
  const restedToday=S.logs.some(l=>l.date===today()&&l.rest);
  const ns=STAGES[stageOf(L)+1];
  const bp=S.bp||0, hp=Math.round(S.hp), J=jobOf(S);
  const t=TITLES.find(x=>x.id===S.eq);
  return `<div class="top">
    <button class="coin" onclick="go('shop')" style="position:absolute;right:14px;top:12px;z-index:5">🪙 ${S.coin||0}</button>
    ${profChip()}
    ${roomStage(S)}
    ${t?`<div class="title-badge" style="margin-top:10px">${t.ic} ${t.name}</div><br>`:''}
    <div class="lvrow ${[...rankOf(L)+J.name].length>10?'tight':''}"><div class="lv">Lv. ${L}</div>${rankTag(L)}<span class="jobtag">${J.name}</span></div>
    ${xpStars(r,n)}
    <div class="xptext">次のレベルまで あと${n-r} EXP</div>
    <div class="hprow"><b>体力</b><div class="hpbar"><i style="width:${hp}%;background:${hp<25?'#ff4d4d':hp<50?'#ffb020':'#3ee08f'}"></i></div><span>${hp}/100</span></div>
  </div>
  <div class="wrap">
    ${firstCard()}
    <button class="btn gold" onclick="go('practice')" style="margin:4px 0 10px">練習を記録する</button>
    <div class="row" style="margin:0 0 16px"><button class="btn ghost" onclick="go('status')" style="flex:1">つよさ</button><button class="btn ghost" onclick="openTodayNote()" style="flex:1">ノート</button><button class="btn ghost" onclick="go('shop')" style="flex:1">ショップ</button></div>
    ${buddyCard()}
    ${parentMsgCard()}
    ${a2hsCard()}
    ${hp<25?`<div class="card warn">⚠ 体力が少なくなっています。疲れがたまるとケガをしやすくなるよ。今日は宿屋で休もう。</div>`:''}
    ${chestCard()}
    ${weekCard()}
    ${placeRivalCard()}
    ${questCard()}
    ${roadCard()}
    ${bossCard()}
    ${bp?`<div class="card" style="border:2px solid var(--gold)"><h3>育成ポイント：${bp}</h3>
      <p class="sub" style="margin:4px 0 8px">好きな能力に振り分けよう（1ポイントで+1）</p>
      ${SPORT.stats.map(s=>`<div class="stat"><span>${s.name}</span><span style="font-size:20px">${rt(S,s.id)}</span><button class="chip" data-bp="${s.id}" ${rt(S,s.id)>=99?'disabled':''}>＋</button></div>`).join('')}
    </div>`:''}
    <div class="card"><h3>能力</h3>
      ${radar(S)}
      ${CATS.filter(c=>c.id!=='game').map(c=>`<div class="grp">${c.name}</div>`+SPORT.stats.filter(x=>x.g===c.id).map(s=>{const p=S.stats[s.id]%3;return `<div class="stat"><span>${s.name}</span><div class="bar"><i style="width:${rt(S,s.id)>=99?100:p/3*100}%"></i></div><span>${rt(S,s.id)}</span></div>`}).join('')).join('')}
      <p class="sub" style="margin:6px 0 0">バーがたまると能力が+1</p>
    </div>
    ${ns?`<div class="card"><h3>次の昇格</h3><p style="margin:8px 0 0">Lv.${ns.lv} で 階級が <b>${RANKS[stageOf(L)+1]}</b> に！ 練習場所は <b>${ns.name}</b>、部屋は <b>${ROOMS[stageOf(L)+1].name}</b> へ</p></div>`:''}
    <div class="card"><h3>🏨 宿屋（休養日）</h3><p class="sub" style="margin:6px 0 12px">体を休めるのも大事な練習。筋肉は休んでいる間に強くなるよ。宿屋に泊まると体力が全回復して、10 EXPもらえる。</p>
      <button class="btn ghost" id="rest" ${restedToday?'disabled':''}>${restedToday?'今日はゆっくり休もう':'宿屋に泊まる'}</button></div>
  </div>`;
}

let pgrp='touch';
const stars=lv=>`<span class="stars">${'★'.repeat(lv)}<i>${'★'.repeat(3-lv)}</i></span>`;
/* ===== レベルに合わせた練習：おすすめ・レベル目標・クイズのむずかしさ =====
   段階 i＝今の練習場所（家の庭0〜スタジアム7）。★の目安：家の庭・近所の公園は★1、大きな公園〜小学校は★2、フットサルコートからは★3
   ・おすすめ👍：目安の★の練習（まだゴールドになっていないもの）＋同じ分類でシルバーになった練習の「次の★」
   ・レベル目標🎯：記録できる練習に、今の段階の目標。はじめて達成すると +30 EXP（段階が上がると目標も上がる） */
const lvIdx=()=>stageOf(lv(S.xp).L);
const recStar=(i=lvIdx())=>i<2?1:i<5?2:3;
function isRec(m){
  if(m.hide)return false;
  const n=mastery(S,m.id).n;
  if(m.lv===recStar()&&n<15)return true;
  return n<7&&m.lv>1&&MENUS.some(x=>x.grp===m.grp&&!x.hide&&x.lv===m.lv-1&&mastery(S,x.id).n>=7);
}
const LV_GOAL={
  lift:[5,10,20,30,50,70,100,150], lift_alt:[3,6,10,20,30,50,70,100], lift_bounce:[5,10,15,20,30,40,50,60], lift_walk:[2,5,10,15,20,30,40,50],
  wall_1t:[5,10,15,20,25,30,40,50], side:[20,24,28,32,36,40,44,48], jump:[1,3,5,10,15,20,30,50], hop:[5,8,10,12,15,18,20,20],
  core:[10,15,20,30,40,50,60,60], side_plank:[5,10,15,20,25,30,40,45], one_leg:[10,15,20,30,40,50,60,60], broad_jump:[110,120,130,140,150,160,170,180],
  dash:[2.9,2.8,2.7,2.6,2.5,2.4,2.3,2.2], speed_drib:[3.8,3.6,3.4,3.2,3.0,2.9,2.8,2.7],
};
function lvGoal(m,i=lvIdx()){
  const t=LV_GOAL[m.id]||(m.max===10?[3,4,5,6,7,8,8,9]:m.max===5?[2,3,3,4,4,5,5,5]:/^30秒で何回/.test(m.rec||'')?[15,20,25,30,35,40,45,50]:null);
  return t?t[Math.min(i,t.length-1)]:null;
}
const goalDone=(m,i=lvIdx())=>((S.lvGoal||{})[m.id]??-1)>=i;
const goalHit=(m,rec,g)=>g!=null&&rec!=null&&(m.lower?rec<=g:rec>=g);
const quizTier=()=>{const i=lvIdx();return i<2?1:i<5?2:3};
const TIER_NAME=['','やさしい','ふつう','むずかしい'];
const LOOK_SECS={1:[4,3.5,3,3,2.5],2:[3,2.5,2,2,1.5],3:[2,1.5,1.2,1,1]};
/* ===== クイズ（頭のトレーニング）=====
   ・ルールクイズ：答えがはっきりしているルールだけを出す（答えのあとに説明）
   ・見る力クイズ：図を少しの時間だけ見せて、消えたら「相手・味方・空いている場所」を答える。
     判断（パス？ドリブル？）には1つの正解がないので出さない。見るくせ（認知）だけを練習する
   練習として記録できるのは1日1回（5分）。2回目からは練習用で、何回でも挑戦できる */
const RULEQ=[
  {lv:1,q:'ボールがゴールラインを半分こえた。ゴール？',a:['ゴール','ゴールじゃない'],c:1,why:'ボールが<b>全部</b>ラインをこえたときだけゴール。半分ではまだゴールじゃないよ。'},
  {lv:1,q:'ボールがタッチライン（横の線）の上にのっている。外に出た？',a:['外に出た','まだコートの中'],c:1,why:'ラインの上はコートの中。ボールが<b>全部</b>ラインの外に出たら「外」だよ。'},
  {lv:1,q:'相手が最後にさわって、タッチラインから外に出た。どっちのスローイン？',a:['自分のチーム','相手のチーム'],c:0,why:'最後にさわったチームの<b>反対のチーム</b>がスローインするよ。'},
  {lv:1,q:'スローインのとき、片足が地面からはなれた。OK？',a:['OK','ダメ'],c:1,why:'両足とも、地面（ラインの上かラインの外）につけたまま投げるよ。'},
  {lv:1,q:'スローインの投げ方はどれ？',a:['片手で横から投げる','両手で、頭のうしろから頭の上を通して投げる','両手で、下から投げる'],c:1,why:'両手で持って、頭のうしろから頭の上を通して投げるよ。'},
  {lv:2,q:'スローインのボールが、だれにもさわらずに相手ゴールに入った。点になる？',a:['点になる','点にならない'],c:1,why:'スローインから<b>直接</b>ゴールに入っても点にならない（相手のゴールキックになる）。'},
  {lv:2,q:'守っている相手が最後にさわって、相手ゴールの横の線（ゴールライン）から出た。何で再開？',a:['コーナーキック','ゴールキック','スローイン'],c:0,why:'守っている側が最後にさわってゴールラインから出たら、せめている側の<b>コーナーキック</b>。'},
  {lv:2,q:'せめている自分が最後にさわって、相手ゴールの横の線（ゴールライン）から出た。何で再開？',a:['コーナーキック','ゴールキック','スローイン'],c:1,why:'せめている側が最後にさわってゴールラインから出たら、守っている側の<b>ゴールキック</b>。'},
  {lv:1,q:'コーナーキックが、だれにもさわらずにゴールに入った。点になる？',a:['点になる','点にならない'],c:0,why:'コーナーキックは、直接ゴールに入っても<b>点になる</b>よ。'},
  {lv:2,q:'キーパーが手でボールを持てるのはどこ？',a:['グラウンドのどこでも','自分のペナルティーエリアの中','ゴールの中だけ'],c:1,why:'キーパーが手を使えるのは、<b>自分のペナルティーエリアの中</b>だけ。'},
  {lv:3,q:'味方が足でわざとキーパーにパスした。キーパーは手でとっていい？',a:['手でとっていい','手でとってはダメ'],c:1,why:'味方が足でわざとけったボールは、キーパーは手でさわれない。足で処理しよう。'},
  {lv:1,q:'相手を手でおしたり、ユニフォームを引っぱったりしたら？',a:['反則','反則じゃない'],c:0,why:'おす・引っぱる・足をかけるのは<b>反則</b>。相手のフリーキックになるよ。'},
  {lv:2,q:'守っている選手が、自分のペナルティーエリアの中で、相手の足をけってたおした。何になる？',a:['ペナルティーキック（PK）','コーナーキック','スローイン'],c:0,why:'自分のペナルティーエリアの中でこの反則をすると、相手の<b>ペナルティーキック</b>になる。'},
  {lv:3,q:'「間接フリーキック」を、だれにもさわらずにゴールに入れた。点になる？',a:['点になる','点にならない'],c:1,why:'間接フリーキックは、けった人<b>以外のだれか</b>がさわってからゴールに入らないと点にならない。'},
  {lv:3,q:'自分の陣地（コートの半分の、自分たちの側）にいるとき、オフサイドになる？',a:['なる','ならない'],c:1,why:'自分の陣地にいるときは、オフサイドに<b>ならない</b>よ。'},
  {lv:3,q:'スローインのボールを、相手のうしろから2人目の選手より前で受けた。オフサイド？',a:['オフサイド','オフサイドじゃない'],c:1,why:'スローイン・ゴールキック・コーナーキックから<b>直接</b>受けたときは、オフサイドにならないよ。'},
  {lv:1,q:'シュートがゴールポストに当たって、コートの中にもどってきた。どうなる？',a:['そのまま試合が続く','ゴールキック','やり直し'],c:0,why:'ポストやバーに当たってコートの中にもどったら、<b>そのまま試合が続く</b>よ。'},
  {lv:2,q:'1つの試合でイエローカードを2枚もらうと？',a:['注意だけ','退場（レッドカード）','相手に1点入る'],c:1,why:'イエローカード2枚で<b>退場</b>（レッドカード）になる。'},
  {lv:2,q:'ボールが手に当たったとき、ハンド（反則）になりやすいのはどっち？',a:['腕を体から大きく広げていた','腕を体につけていた'],c:0,why:'わざと手でさわったり、腕を広げて体を大きくしてボールに当たると<b>ハンド</b>になりやすい。'},
  {lv:1,q:'【マナー】相手の選手がたおれて動けない。自分がボールを持っていたら？',a:['そのままシュートする','ボールを外に出して試合を止める'],c:1,why:'ルールではなくマナー（フェアプレー）。ケガをした人がいたら、<b>ボールを外に出して</b>手当てできるようにしよう。'},
];
const QUIZ_N=5;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const quizDoneToday=id=>S.logs.some(l=>l.date===today()&&l.menu===id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
/* 見る力クイズの問題を1つ作る（答えが1つに決まる配置になるまで作り直す）
   向き：右がせめる方向（前）。opp＝相手、mate＝味方 */
function lookQ(t,sec,tier=2){
  for(let tries=0;tries<400;tries++){
    const me={x:rnd(30,58),y:rnd(32,68)}, P=[me], opp=[], mate=[];
    const inb=p=>p.x>=10&&p.x<=148&&p.y>=10&&p.y<=90;
    const put=(arr,p,min=14)=>{if(!inb(p)||P.some(o=>dist(o,p)<min))return false;arr.push(p);P.push(p);return true};
    const fill=(arr,n,ok=()=>true)=>{let k=0;while(arr.length<n&&k++<200){const p={x:rnd(10,148),y:rnd(10,90)};if(ok(p))put(arr,p)}return arr.length===n};
    const nums=n=>n<=1?[1,2,3]:[n-1,n,n+1];
    let q,opts,why;
    if(t==='opp'||t==='mate'){
      const no=t==='opp'?(tier===1?2+Math.floor(Math.random()*2):tier===2?2+Math.floor(Math.random()*3):3+Math.floor(Math.random()*4)):1+Math.floor(Math.random()*3);
      const nm=t==='mate'?1+Math.floor(Math.random()*4):1+Math.floor(Math.random()*3);
      if(!fill(opp,no)||!fill(mate,nm))continue;
      const n=t==='opp'?no:nm;
      q=t==='opp'?'相手（赤）は何人いた？':'味方（青）は何人いた？ （自分はのぞく）';
      opts=nums(n).map(v=>({t:v+'人',c:v===n}));
      why=t==='opp'?`相手は <b>${n}人</b> いたよ。`:`味方は <b>${n}人</b> いたよ。`;
    }else if(t==='near'){
      const D=[['up','⬆ 上',0,-1],['down','⬇ 下',0,1],['back','⬅ うしろ',-1,0],['fwd','➡ 前',1,0]], d=D[Math.floor(Math.random()*4)], r=rnd(18,24);
      if(!put(opp,{x:me.x+d[2]*r+rnd(-4,4),y:me.y+d[3]*r+rnd(-4,4)}))continue;
      if(!fill(opp,2+Math.floor(Math.random()*2),p=>dist(p,me)>=48)||!fill(mate,1+Math.floor(Math.random()*2)))continue;
      const s=[...opp].sort((a,b)=>dist(a,me)-dist(b,me)); if(s[0]!==opp[0]||dist(s[1],me)-dist(s[0],me)<20)continue;
      q='いちばん近くにいた相手は、自分のどっち？';
      opts=D.map(x=>({t:x[1],c:x===d}));
      why=`いちばん近い相手は <b>${d[1].slice(2)}</b> にいたよ。ボールを受ける前に、近い相手を見ておこう。`;
    }else if(t==='space'){
      me.y=rnd(42,58);
      const up=Math.random()<.5, n=2+Math.floor(Math.random()*2);   // up＝上の方に相手が多い
      if(!fill(opp,n,p=>p.x>me.x+15&&(up?p.y<44:p.y>56)))continue;
      if(!fill(opp,n+(Math.random()<.5?1:0),p=>p.x<me.x-12))continue;
      if(!fill(mate,1+Math.floor(Math.random()*2)))continue;
      const ahead=opp.filter(p=>p.x>me.x); if(ahead.some(p=>up?p.y>=50:p.y<=50))continue;
      q='自分より前（ゴールの方）で、空いていたのはどっち？';
      opts=[{t:'⬆ 上の方',c:!up},{t:'⬇ 下の方',c:up}];
      why=`相手は <b>${up?'上':'下'}の方</b> に集まっていたから、空いていたのは <b>${up?'下':'上'}の方</b>。相手の場所が分かると、空いている場所が見えるよ。`;
    }else{ // free：フリーの味方
      const L=['A','B','C'], fi=Math.floor(Math.random()*3);
      for(let k=0;k<3;k++){let ok=false;for(let j=0;j<100&&!ok;j++)ok=put(mate,{x:rnd(20,148),y:rnd(12,88)},26);if(!ok)break}
      if(mate.length<3)continue;
      let bad=false;
      for(let k=0;k<3;k++){if(k===fi)continue;const a=Math.random()*Math.PI*2,r=rnd(10,12.5);if(!put(opp,{x:mate[k].x+Math.cos(a)*r,y:mate[k].y+Math.sin(a)*r},9)){bad=true;break}}
      if(bad)continue;
      if(!fill(opp,opp.length+Math.floor(Math.random()*2),p=>dist(p,mate[fi])>=40))continue;
      const near=m=>Math.min(...opp.map(o=>dist(o,m)));
      if(near(mate[fi])<34||mate.some((m,k)=>k!==fi&&near(m)>13.5))continue;
      mate.forEach((m,k)=>m.lab=L[k]);
      q='相手がそばにいない「フリーの味方」はだれ？';
      opts=L.map((x,k)=>({t:'味方 '+x,c:k===fi}));
      why=`<b>味方 ${L[fi]}</b> のまわりには相手がいなかったよ。ほかの味方には、近くに相手がいた。`;
    }
    return {t,sec,me,opp,mate,q,opts,why};
  }
  return t==='opp'?null:lookQ('opp',sec,tier);
}
/* 見る力クイズの図（show=false なら選手をかくす） */
function lookSvg(q,show){
  const pc=(p,c,lab)=>`<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><circle r="6.2" fill="${c}" stroke="#0a0f1e" stroke-width="1.4"/>${lab?`<text y="3.2" text-anchor="middle" font-size="8" font-weight="900" fill="#fff" font-family="sans-serif">${lab}</text>`:''}</g>`;
  const f=`<rect width="160" height="100" rx="8" fill="#2f8a47"/>${[0,32,64,96,128].map(x=>`<rect x="${x+16}" width="16" height="100" fill="#2a7c40"/>`).join('')}
    <rect x="3" y="3" width="154" height="94" rx="6" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/><rect x="132" y="28" width="25" height="44" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/><rect x="154" y="40" width="5" height="20" fill="#fff"/>`;
  const cap='<p class="lookcap"><span>🟡自分　🔵味方　🔴相手</span><b>せめる方向 ➡</b></p>';
  if(!show)return cap+`<svg viewBox="0 0 160 100" class="lookfig">${f}<text x="80" y="62" text-anchor="middle" font-size="34" font-weight="900" fill="rgba(255,255,255,.75)" font-family="sans-serif">？</text></svg>`;
  return cap+`<svg viewBox="0 0 160 100" class="lookfig">${f}${q.mate.map(p=>pc(p,'#2b59c3',p.lab)).join('')}${q.opp.map(p=>pc(p,'#e63946')).join('')}
    ${pc(q.me,'#f5b301')}<circle cx="${(q.me.x+6.5).toFixed(1)}" cy="${(q.me.y+4).toFixed(1)}" r="2.6" fill="#fff" stroke="#111" stroke-width=".8"/><text x="${q.me.x.toFixed(1)}" y="${(q.me.y-9).toFixed(1)}" text-anchor="middle" font-size="7" font-weight="900" fill="#fff" stroke="rgba(0,0,0,.6)" stroke-width="2" paint-order="stroke" font-family="sans-serif">自分</text></svg>`;
}
let QZ=null;
function quizCard(m){
  const done=quizDoneToday(m.id), past=isPast(draft.date);
  return `<div class="card"><h3>${m.quiz==='rule'?'📘':'👀'} クイズに挑戦（${QUIZ_N}問）</h3>
    <p class="lvtag">今のレベルのむずかしさ：<b>${TIER_NAME[quizTier()]}</b>${m.quiz==='look'?`（図が出るのは ${LOOK_SECS[quizTier()][0]}秒→${LOOK_SECS[quizTier()][4]}秒）`:''}<br><span>練習場所がレベルアップすると、問題もむずかしくなるよ</span></p>
    <p class="sub" style="margin:6px 0 10px;line-height:1.7">${m.quiz==='look'?'図が少しの時間だけ出るよ。消えたら答えよう。<br>🟡自分　🔵味方　🔴相手　（右がせめる方向）':'答えたあとに説明が出るよ。まちがえても大丈夫！'}<br>
    練習として記録できるのは<b>1日1回</b>（5分・+10 EXP）。${past?'<br>前の日の分は記録できないよ（練習はできる）。':done?'<br><b>今日はもう記録したよ。</b>何回でも練習できる！':''}</p>
    <p class="sub" style="margin:0 0 10px">今の自己ベスト：<b>${S.best[m.id]!=null?S.best[m.id]+m.unit:'まだなし'}</b></p>
    <button class="btn gold" id="qstart">クイズを始める</button></div>`;
}
function startQuiz(){
  const m=menuOf(draft.menu); if(!m||!m.quiz)return;
  const qs=m.quiz==='rule'
    ?shuffle(RULEQ.filter(q=>q.lv<=quizTier())).slice(0,QUIZ_N).map(q=>({...q,opts:shuffle(q.a.map((t,k)=>({t,c:k===q.c})))}))
    :(quizTier()===1?shuffle(['opp','mate','near','space','opp']):shuffle(['opp','mate','near','space','free'])).map((t,i)=>lookQ(t,LOOK_SECS[quizTier()][i],quizTier()));
  QZ={m,i:0,ok:0,qs,ans:-1}; quizStep();
}
function quitQuiz(){if(QZ)clearTimeout(QZ.t);QZ=null;closeOv()}
function quizBox(h){document.getElementById('ovbox').innerHTML=h;document.getElementById('ov').classList.add('show');bindQuiz()}
const quizHead=()=>`<p class="qzhead"><span>${QZ.m.name}</span><b>${QZ.i+1} / ${QUIZ_N}</b><span>正解 ${QZ.ok}</span></p>`;
const quizOpts=q=>`<div class="qzopts">${q.opts.map((o,k)=>`<button class="btn ghost" data-qa="${k}">${o.t}</button>`).join('')}</div>`;
function quizStep(){
  if(QZ.i>=QUIZ_N)return quizEnd();
  const q=QZ.qs[QZ.i];
  if(QZ.m.quiz==='rule')quizBox(`${quizHead()}<h3 class="qzq">${q.q}</h3>${quizOpts(q)}<button class="tquit" onclick="quitQuiz()">やめる</button>`);
  else quizBox(`${quizHead()}<div class="qzfig">${lookSvg(q,false)}</div><p class="sub" style="margin:8px 0 12px">図は <b>${q.sec}秒</b> で消えるよ。相手・味方・空いている場所をよく見よう</p><button class="btn gold" id="qzlook">👀 図を見る</button><button class="tquit" onclick="quitQuiz()">やめる</button>`);
}
function bindQuiz(){
  document.querySelectorAll('[data-qa]').forEach(b=>b.onclick=()=>quizAnswer(+b.dataset.qa));
  const lk=document.getElementById('qzlook');
  if(lk)lk.onclick=()=>{
    const q=QZ.qs[QZ.i], i=QZ.i;
    quizBox(`${quizHead()}<div class="qzfig">${lookSvg(q,true)}</div><div class="qzbar"><i style="animation-duration:${q.sec}s"></i></div>`);
    clearTimeout(QZ.t);
    QZ.t=setTimeout(()=>{if(!QZ||QZ.i!==i||!document.getElementById('ov').classList.contains('show'))return;
      quizBox(`${quizHead()}<div class="qzfig">${lookSvg(q,false)}</div><h3 class="qzq">${q.q}</h3>${quizOpts(q)}`)},q.sec*1000);
  };
  const nx=document.getElementById('qznext'); if(nx)nx.onclick=()=>{QZ.i++;quizStep()};
  const sv=document.getElementById('qzsave'); if(sv)sv.onclick=()=>{const sc=QZ.ok;QZ=null;closeOv();draft={...draft,min:5,rec:String(sc)};doPractice()};
  const ag=document.getElementById('qzagain'); if(ag)ag.onclick=startQuiz;
}
function quizAnswer(k){
  const q=QZ.qs[QZ.i], o=q.opts[k]; if(!o||QZ.ans===QZ.i)return;
  QZ.ans=QZ.i; if(o.c){QZ.ok++;sfx('ok')}
  const right=q.opts.find(x=>x.c).t;
  quizBox(`${quizHead()}${QZ.m.quiz==='look'?`<div class="qzfig">${lookSvg(q,true)}</div>`:`<h3 class="qzq">${q.q}</h3>`}
    <div class="qzres ${o.c?'ok':'ng'}">${o.c?'⭕ 正解！':'❌ ざんねん'}</div>
    <p class="qzwhy">答え：<b>${right}</b><br>${q.why}</p>
    <button class="btn gold" id="qznext">${QZ.i+1<QUIZ_N?'つぎへ':'結果を見る'}</button>`);
}
function quizEnd(){
  const {m,ok}=QZ, done=quizDoneToday(m.id)||isPast(draft.date);
  quizBox(`<div class="star">${boltImg(ok>=4?'joy':ok>=2?'cheer':'wow','big')}</div>
    <h2>${ok} / ${QUIZ_N} 問 正解</h2>
    <p class="sub">${ok===QUIZ_N?'パーフェクト！ すごい！':ok>=3?'いいね！ その調子！':'説明を思い出して、また挑戦しよう！'}</p>
    ${done?`<p class="sub">${isPast(draft.date)?'前の日の分は記録できないよ。':'今日はもう記録したよ。'}ここからは練習用（何回でも挑戦できる）</p>`:`<button class="btn gold" id="qzsave">記録する（+${5*2} EXP）</button>`}
    <button class="btn ghost" id="qzagain" style="margin-top:10px">もう一度</button>
    <button class="btn ghost" style="margin-top:10px" onclick="quitQuiz()">とじる</button>`);
}
function practiceView(){
  const m=menuOf(draft.menu), boost=boostStats();
  if(!m) return `${isPast(draft.date)?'':stageScene(S,true)}<div class="wrap pwrap">
    ${pastBar()}    <h2 style="margin:4px 0 2px">何を練習した？</h2>
    <p class="sub plegend">👍おすすめ（今は★${recStar()}が目安）　🌱伸びやすい（経験×1.5）　★むずかしさ</p>
    <div class="gtabs">${GRPS.map(g=>`<button class="gtab ${g.id===pgrp?'on':''}" data-g="${g.id}"><span>${g.ic}</span><b>${g.name.replace(/・/g,"・<wbr>")}</b></button>`).join('')}</div>
    <div class="mlist">${SPORT.menus.filter(x=>x.grp===pgrp&&!x.hide).map(x=>`<button class="mitem" data-m="${x.id}"><div class="mthumb">${diag(x.d)}</div>
      <div class="minfo"><b>${x.name}</b>${stars(x.lv)}${medalTag(mastery(S,x.id),1)}<span class="sub">${Object.keys(x.gain).slice(0,2).map(statName).join('・')}</span>${x.pair?'<span class="pairtag">👪 親と2人</span>':''}${isRec(x)?'<span class="rectag">👍 おすすめ</span>':''}</div>
      ${boost.includes(Object.keys(x.gain)[0])?'<em class="nobi">🌱</em>':''}</button>`).join('')}</div>
  </div>`;
  const masteryCard=(()=>{const Q=mastery(S,m.id);return `<div class="card mastcard"><h3>熟練度 ${medalTag(Q)||'<span class="sub">まだ練習していない</span>'}</h3><p class="sub" style="margin:6px 0 0">この練習をした回数：<b style="color:var(--ink)">${Q.n}回</b>${Q.next?`　次のメダルまで あと${Q.next-Q.n}回`:'　最高ランク！'}</p>${SKILLS.filter(k=>k.need&&k.need[0]===m.id&&!(S.skills||[]).includes(k.name)).map(k=>`<p class="sub" style="margin:4px 0 0">${SKILL_TIER[k.tier].ic} あと${Math.max(0,k.need[1]-Q.n)}回で「${k.name}」を習得できるかも</p>`).join('')}
      <p class="gainrow"><span class="sub">上がる能力</span>　${Object.entries(m.gain).map(([id,w])=>`${statName(id)}<b class="gmark">${w>=1?'◎':w>=.4?'○':'△'}</b>`).join('　')}${boost.includes(Object.keys(m.gain)[0])?'　<span class="nobitag">🌱 のびどき</span>':''}</p></div>`})();
  // スマホで長くならないように：図解・やり方 → 練習時間 → 記録 → 熟練度と上がる能力。「記録する」は画面の下に固定（.savebar）
  return `<div class="wrap pdetail">
    ${pastBar()}<button class="chip mini" id="mback" style="margin:0 0 8px">‹ メニュー一覧</button>
    <div class="mdetail"><div class="mbig">${diag(m.d,null,true)}</div>
      <h2 style="margin:10px 0 4px">${m.name} ${stars(m.lv)}</h2>
      ${m.pair?'<p class="pairtag big">👪 家族と2人でやる練習</p>':''}
      <ol class="how">${m.how.map(h=>`<li>${h}</li>`).join('')}</ol>
      <p class="safe">⚠ 平らで安全な場所で。痛いところがあるときは、すぐにやめて休もう</p>
      <div class="legend"><span><i style="background:#ffd84a"></i>ボールの動き</span><span><i style="background:#eaf2ff"></i>人の動き</span><span><i style="background:#ff8a00"></i>コーン</span></div>
    </div>
    ${m.quiz?masteryCard+quizCard(m):`
    <div class="card mincard"><h3>練習時間 <b class="minval"><span id="minv">${draft.min}</span>分</b></h3>
      <div class="minbtns">${MIN_CHOICES.map(v=>`<button class="minbtn ${v===draft.min?'on':''}" data-min="${v}">${v}<small>分</small></button>`).join('')}</div>
    </div>
    ${m.rec?`<div class="card reccard"><h3>記録（わかれば）<span class="sub">${m.rec}（${m.unit}）</span></h3>
      <input type="number" id="rec" inputmode="decimal" step="${m.dec?'0.1':'1'}" min="0" ${m.max?`max="${m.max}"`:''} value="${esc(draft.rec)}" placeholder="—">
      <div class="recinfo"><div class="ri"><span class="rl">🏅 自己ベスト</span><b>${S.best[m.id]!=null?S.best[m.id]+m.unit:'まだなし'}</b><small>更新で +30 EXP</small></div>
      ${(()=>{const g=lvGoal(m);return g==null?'':`<div class="ri ${goalDone(m)?'done':''}"><span class="rl">🎯 今の目標</span><b>${g}${m.unit}${m.lower?'以内':'以上'}</b><small>${goalDone(m)?'✅ 達成ずみ':'はじめて達成で +30 EXP'}</small></div>`})()}</div>
      ${lvGoal(m)==null?'':`<p class="sub rinote">目標は練習場所「${STAGES[lvIdx()].name}」のもの。場所がレベルアップすると上がるよ</p>`}</div>`:''}
    ${draft.timed?`<div class="card timedone">⏱ タイマーで <b>${draft.min}分</b> 練習したよ！ 記録があれば入れて「記録する」を押そう</div>`:''}
    ${masteryCard}
    <div class="savebar">
    ${isPast(draft.date)?'':`<button class="btn ghost timerbtn" id="tstart">⏱ タイマー<small>（<span id="tmin">${draft.min}</span>分）</small></button>`}
    ${m.id==='note'?`<button class="btn gold" id="savenote">📓 ノートを書いて記録　<span id="xpv">+${calcXP()}</span> EXP</button>`:`<button class="btn gold" id="save">記録する　<span id="xpv">+${calcXP()}</span> EXP</button>`}
    </div>`}
  </div>`;
}
/* ===== 前の日の記入：きろくのカレンダーで日付を押して、その日の練習やノートを入れる =====
   EXP・コイン・能力は今日の練習と同じ。今日のクエストは対象外で、HPもへらない */
const isPast=d=>/^\d{4}-\d{2}-\d{2}$/.test(d||'')&&d<today();
/* 前の日の記入は14日前まで。1日に記録できる練習は合わせて180分まで（たくさん入れて経験値をかせぐのを防ぐ） */
const PAST_DAYS=14, DAY_MAX_MIN=180;
const canFill=d=>{if(!isPast(d))return false;const f=new Date();f.setDate(f.getDate()-PAST_DAYS);return d>=ds(f)};
const dayMin=d=>S.logs.filter(l=>l.date===d&&!l.rest&&l.menu!=='note').reduce((a,l)=>a+(l.min||0),0);
const dayLabel=d=>{const [y,m,k]=d.split('-').map(Number);return `${m}月${k}日（${'日月火水木金土'[new Date(y,m-1,k).getDay()]}）`};
const pastBar=()=>isPast(draft.date)?`<div class="pastbar"><b>📅 ${dayLabel(draft.date)} の練習を記入中</b><button class="chip mini" onclick="go('log')">やめる</button></div>`:'';
function startDay(d){closeOv(); if(!isPast(d)){go('practice');return}
  if(!canFill(d)){dialog({icon:'📅',title:`記入できるのは${PAST_DAYS}日前までだよ`,msg:'練習した日に、なるべくその日のうちに記録しよう。'});return}
  draft={menu:null,min:5,rec:'',date:d}; tab='practice'; render()}
function noteDay(d){const l=noteAt(d); openNote(l,NOTE_MIN,d)}
function openDay(d){
  if(d>today())return;
  const L=S.logs.filter(l=>l.date===d), n=noteAt(d);
  document.getElementById('ovbox').innerHTML=`<h2 style="font-size:22px">${dayLabel(d)}</h2>
    ${L.length?`<ul>${L.map(l=>`<li>${l.rest?'🏨 休養日':`${(menuOf(l.menu)||{name:'練習'}).name} ${l.min}分${l.rec!=null?`（記録 ${esc(l.rec)}）`:''}${noteOf(l)?' 📓':''}`}</li>`).join('')}</ul>`:'<p class="sub" style="margin:10px 0 16px">この日の記録はまだないよ</p>'}
    ${d===today()||canFill(d)?`<button class="btn gold" onclick="startDay('${d}')">練習を記入する</button>
    <button class="btn ghost" style="margin-top:10px" onclick="noteDay('${d}')">${n&&noteOf(n)?'練習ノートを読む・書き足す':'練習ノートを書く'}</button>`
    :`<p class="sub" style="margin:0 0 8px">記入できるのは${PAST_DAYS}日前までだよ</p>${n&&noteOf(n)?`<button class="btn ghost" onclick="noteDay('${d}')">練習ノートを読む</button>`:''}`}
    <button class="btn ghost" style="margin-top:10px" onclick="closeOv()">とじる</button>`;
  document.getElementById('ov').classList.add('show');
}
/* 新しい順（日付順）を守って記録を入れる */
function addLog(l){const i=S.logs.findIndex(x=>x.date<=l.date); if(i<0)S.logs.push(l); else S.logs.splice(i,0,l)}
function calcXP(){return draft.min*2}
/* ===== 練習タイマー：スタートすると時間を数え、ボルトが声をかける。終わるとそのまま記録へ =====
   時間は「始めた時刻」から計算するので、画面を閉じても続きから数えられる */
const TIMER_TALK=['いいね！ その調子！','ボールをよく見て！','ナイスタッチ！','あと少し！ がんばれ！','フォームを意識しよう！','呼吸を整えてね','キミならできる！','すごい集中力だ！'];
let timerTick=null, wakeLock=null;
const tElapsed=T=>T.acc+(T.run?Date.now()-T.start:0);
function timerView(){
  const T=S.timer, m=menuOf(T.menu), L=lv(S.xp).L, i=stageOf(L), st=STAGES[i];
  return `<div class="tview" style="background-image:${stageImg(i)},${st.bg}">
    <div class="tmenu">${m.name}</div>
    <div class="tchar">${charView(dressed(S),L,i)}</div>
    <div class="tclock"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="tbg"/><circle cx="60" cy="60" r="52" class="tfg" id="tring" pathLength="100"/></svg>
      <div><b id="ttime">0:00</b><small>目標 ${T.goal}分</small></div></div>
    <div class="ttalk">${boltImg('cheer')}<div class="bubble" id="ttalk">スタート！ いっしょにがんばろう！</div></div>
    <div class="tbtns"><button class="btn ghost" id="tpause">${T.run?'一時停止':'再開'}</button><button class="btn gold" id="tend">終わって記録</button></div>
    <button class="tquit" id="tquit">やめる</button>
  </div>`;
}
function bindTimer(){
  const T=S.timer; if(!T){go('practice');return}
  document.getElementById('nav').classList.add('hide');
  try{if(navigator.wakeLock&&!wakeLock)navigator.wakeLock.request('screen').then(w=>wakeLock=w).catch(()=>{})}catch(e){}
  let lastTalk=-1, half=false, done=false;
  const upd=()=>{
    if(!document.getElementById('ttime')){clearInterval(timerTick);return}
    const ms=tElapsed(T), sec=Math.floor(ms/1000), p=Math.min(100,ms/(T.goal*600));
    document.getElementById('ttime').textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;
    document.getElementById('tring').style.strokeDasharray=`${p} 100`;
    const k=Math.floor(sec/30); if(T.run&&k!==lastTalk&&sec>0){lastTalk=k;document.getElementById('ttalk').textContent=TIMER_TALK[k%TIMER_TALK.length]}
    if(!half&&p>=50){half=true;if(T.run){sfx('ok');document.getElementById('ttalk').textContent='半分まできた！ ナイス！'}}
    if(!done&&p>=100){done=true;sfx('level');vib([80,60,80]);document.getElementById('ttalk').textContent='目標達成！ 「終わって記録する」を押そう！';document.querySelector('.tclock').classList.add('goal')}
  };
  clearInterval(timerTick); timerTick=setInterval(upd,500); upd();
  document.getElementById('tpause').onclick=()=>{if(T.run){T.acc=tElapsed(T);T.run=false}else{T.start=Date.now();T.run=true}save();go('timer')};
  const stop=()=>{clearInterval(timerTick);try{wakeLock&&wakeLock.release()}catch(e){}wakeLock=null};
  document.getElementById('tend').onclick=()=>{
    const min=Math.max(5,Math.min(90,Math.round(tElapsed(T)/60000/5)*5));
    stop(); draft={menu:T.menu,min,rec:'',timed:true}; S.timer=null; save(); go('practice');
  };
  document.getElementById('tquit').onclick=async()=>{
    if(!await dialog({icon:'⏱',title:'タイマーをやめる？',msg:'この練習は記録されません。',ok:'やめる',cancel:'続ける'}))return;
    stop(); S.timer=null; save(); go('practice');
  };
}
function bindPractice(){
  document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{pgrp=b.dataset.g;const y=window.scrollY;render();window.scrollTo(0,y)});
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{draft.menu=b.dataset.m;draft.rec='';render()});
  const bk=document.getElementById('mback'); if(bk) bk.onclick=()=>{draft.menu=null;render()};
  document.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{draft.min=+b.dataset.min;document.getElementById('minv').textContent=draft.min;const tm=document.getElementById('tmin');if(tm)tm.textContent=draft.min;document.getElementById('xpv').textContent='+'+calcXP();document.querySelectorAll('[data-min]').forEach(x=>x.classList.toggle('on',x===b))});
  const rc=document.getElementById('rec');
  if(rc)rc.oninput=e=>{draft.rec=e.target.value};
  const sv=document.getElementById('save');
  if(sv)sv.onclick=doPractice;
  const sn=document.getElementById('savenote');
  if(sn)sn.onclick=()=>openNote(null,draft.min,isPast(draft.date)?draft.date:today());
  const ts=document.getElementById('tstart');
  if(ts)ts.onclick=()=>{S.timer={menu:draft.menu,goal:draft.min,start:Date.now(),acc:0,run:true};save();go('timer')};
  const qz=document.getElementById('qstart'); if(qz)qz.onclick=startQuiz;
}
function checkQuests(){
  S.qd=S.qd||{}; const d=today(), done=S.qd[d]=S.qd[d]||[];
  const L=S.logs.filter(l=>l.date===d&&!l.rest); let xp=0,coin=0; const notes=[];
  quests(d).forEach(q=>{if(!done.includes(q.id)&&q.ok(L)){done.push(q.id);xp+=30;coin+=20;S.qcount=(S.qcount||0)+1;notes.push(`📜 クエストクリア：${q.t}`)}});
  if(notes.length&&done.length===3){coin+=50;notes.push('📜 今日のクエスト コンプリート！ 🪙+50')}
  return {xp,coin,notes};
}
function checkBoss(m,rec){
  const B=boss();
  if(B.beaten||rec==null||BOSSES[B.idx].menu!==m.id)return{xp:0,coin:0,notes:[]};
  if(m.lower?rec<=B.target:rec>=B.target){B.beaten=true;S.bossWins=(S.bossWins||0)+1;return{xp:100,coin:150,notes:[`⚔️ ライバル「${BOSSES[B.idx].name}」を撃破！`]}}
  return{xp:0,coin:0,notes:[`⚔️ ライバルまで あと少し！（目標 ${B.target}${m.unit}）`]};
}
function doPractice(){
  recoverHP();
  const m=menuOf(draft.menu), past=isPast(draft.date), day=past?draft.date:today(), thisWeek=day>=weekKey();
  if(!m)return;   // 連打などで、記録したあとの古いボタンが押されたとき
  if(past&&!canFill(day)){dialog({icon:'📅',title:`記入できるのは${PAST_DAYS}日前までだよ`});return}
  if(m.id!=='note'&&dayMin(day)+draft.min>DAY_MAX_MIN){dialog({icon:'🏨',title:`1日に記録できるのは${DAY_MAX_MIN}分までだよ`,msg:`${past?dayLabel(day):'今日'}はもう ${dayMin(day)}分 記録しているよ。たくさん練習したね！ 休むのも大事な練習だよ。`});return}
  let xp=calcXP(), notes=[], coin=draft.min, pb=false;
  const rec=draft.rec===''?null:Number(draft.rec);
  const first=!S.logs.some(l=>!l.rest);
  if(rec!=null&&(isNaN(rec)||rec<0||(m.max&&rec>m.max))){dialog({icon:'🔢',title:'記録の数字を確かめてね',msg:m.max?`0〜${m.max}の数字で入力してね。`:'0以上の数字で入力してね。'});return}
  if(rec!=null){
    const b=S.best[m.id], better=b==null||(m.lower?rec<b:rec>b);
    if(better){if(b!=null){xp+=30;coin+=20;pb=true;notes.push('🌟 自己ベスト更新！ ボーナス +30 EXP')}S.best[m.id]=rec}
    const g=lvGoal(m), gi=lvIdx();
    if(goalHit(m,rec,g)&&!goalDone(m,gi)){S.lvGoal=S.lvGoal||{};S.lvGoal[m.id]=gi;xp+=30;coin+=20;notes.push(`🎯 レベル目標クリア！（${g}${m.unit}）ボーナス +30 EXP`)}
  }
  const before=ratings(S), base=Math.ceil(draft.min/5), boost=boostStats(), J=jobOf(S);
  for(const [id,w] of Object.entries(m.gain)) S.stats[id]+=base*w*(boost.includes(id)?1.5:1)*jobMult(J,id);
  const after=ratings(S);
  const ups=SPORT.stats.filter(x=>after[x.id]>before[x.id]).map(x=>`📈 ${x.name} ${before[x.id]} → <b style="color:var(--ok)">${after[x.id]}</b>`);
  notes.unshift(...(ups.length?ups:[`${statName(Object.keys(m.gain)[0])}の経験がたまった（もうすぐアップ）`]));
  if(Object.keys(m.gain).some(id=>boost.includes(id))) notes.push('🌱 のびどきボーナス ×1.5');
  if(jobMult(J,Object.keys(m.gain)[0])>1) notes.push(`⚽ ${J.name}の職業ボーナス`);
  const mb=mastery(S,m.id).i;
  const log={date:day,menu:m.id,min:draft.min,rec,xp,pb,...(draft.note?{note:draft.note}:{})}; addLog(log);
  if(past)notes.unshift(`📅 ${dayLabel(day)} の練習を記入した`);
  if(first){xp+=100;coin+=50;S.bonusChest=(S.bonusChest||0)+1;notes.unshift('🎉 はじめての練習ボーナス！ +100 EXP・🪙50・🎁宝箱')}
  {const ma=mastery(S,m.id);if(ma.i>mb)notes.push(`🏅 「${m.name}」の熟練度が <b>${ma.m.name}</b> に上がった！`)}
  if(!past){S.hp=Math.max(0,S.hp-draft.min/2);const q=checkQuests(); xp+=q.xp; coin+=q.coin; notes.push(...q.notes)}
  if(thisWeek){const bb=checkBoss(m,rec); xp+=bb.xp; coin+=bb.coin; notes.push(...bb.notes)}
  if(thisWeek&&weekDays()>=WEEK_GOAL&&S.wgoal!==weekKey()){S.wgoal=weekKey();xp+=50;coin+=100;S.charm=Math.min(3,(S.charm??1)+1);notes.push('📅 今週の目標（4日）達成！ 50 EXP・🪙100・お守り+1')}
  log.xp=xp;
  const tmin=S.logs.filter(l=>l.date===today()&&!l.rest).reduce((a,l)=>a+l.min,0);
  if(past){/* 前の日の記入では 今日のつかれの注意は出さない */}
  else if(S.hp<25) notes.push('⚠ HPが少ないよ。疲れがたまっています。明日は宿屋で休もう');
  else if(tmin>120) notes.push('⚠ 今日はたくさん練習したね。やりすぎはケガのもと。ここまでにしよう');
  gain(xp,notes,coin,log);
  draft={menu:null,min:5,rec:''};
  if(past){tab='log';render()}
}
function doRest(){
  recoverHP();
  S.logs.unshift({date:today(),rest:true,xp:10});
  S.hp=100;
  gain(10,['🏨 宿屋に泊まった！ HPが全回復した'],5);
}
function unlocks(){
  S.skills=S.skills||[];
  const newT=TITLES.filter(t=>!has(S,t.id)&&t.ok(S));
  newT.forEach(t=>S.titles.push(t.id));
  if(newT.length&&!S.eq)S.eq=newT[newT.length-1].id;
  const newS=SKILLS.filter(k=>!S.skills.includes(k.name)&&k.ok(S));
  newS.forEach(k=>S.skills.push(k.name));
  const newN=nickUps();
  return {newT,newS,newN};
}
function gain(xp,notes,coin=0,log=S.logs[0]){
  const before=lv(S.xp).L;
  S.xp+=xp;
  const after=lv(S.xp).L;
  if(after>before){S.bp=(S.bp||0)+3*(after-before);notes.push(`育成ポイント +${3*(after-before)}`)}
  if(stageOf(after)>stageOf(before)){const R=STAGES[stageOf(after)];notes.push(`昇格！ 階級が <b>${rankOf(after)}</b> になった！`);notes.push(`📍 練習場所が <b>${R.name}</b> にレベルアップ！`);notes.push(`🏠 部屋が <b>${ROOMS[stageOf(after)].name}</b> に引っこした！`)}
  DECOS.filter(d=>before<d.lv&&after>=d.lv).forEach(d=>notes.push(`📦 部屋に <b>${d.name}</b> が届いた！`));
  const {newT,newS,newN}=unlocks();
  newN.forEach(({N,x})=>notes.push(`${N.ic} ${N.name}の二つ名が <b>「${x.t}」</b> になった！`));
  coin+=newT.length*30+(stageOf(after)>stageOf(before)?200:0);
  coin+=roadGain(xp,notes);
  coin+=placeCheck(notes);
  if(Math.floor((totalMin())/60)>Math.floor((totalMin()-(log&&!log.rest?log.min:0))/60)&&log&&!log.rest)notes.push('🎁 宝箱をゲット！ ホームで開けよう');
  if(coin){S.coin=(S.coin||0)+coin;notes.push(`🪙 コイン +${coin}`)}
  save();tab='home';render();
  showResult(xp,before,after,newT,[],notes,newS);
}
function allot(id){
  if(!(S.bp>0))return;
  S.stats[id]=Math.max(S.stats[id],(rt(S,id)-40)*3)+3; S.bp--;
  const {newT,newS,newN}=unlocks();
  if(newT.length)S.coin=(S.coin||0)+newT.length*30;
  save();render();
  const nn=newN.map(({N,x})=>`${N.ic} ${N.name}の二つ名が <b>「${x.t}」</b> になった！`);
  if(newT.length||newS.length||nn.length)showResult(0,1,1,newT,[],[...(newT.length?[`🪙 コイン +${newT.length*30}`]:[]),...nn],newS);
}
/* 全画面のカットイン演出（昇格・引っこしなど）。タップで次へ */
function cutin({kicker,title,color='#f5b301',lines=[],L,i}){
  return new Promise(res=>{
    const d=document.createElement('div'); d.className='cutin';
    const c=dressed(S);
    d.innerHTML=`<div class="cut-rays" style="--c:${color}"></div><div class="cut-band" style="--c:${color}"></div>
      <div class="cut-char">${charView(c,L,i)}</div>
      <div class="cut-text"><small>${kicker}</small><h1 style="--c:${color}">${title}</h1>${lines.map(x=>`<p>${x}</p>`).join('')}<em>タップして続ける</em></div>`;
    document.body.appendChild(d); sfx('stage'); vib([40,40,120]);
    requestAnimationFrame(()=>d.classList.add('on'));
    setTimeout(()=>d.onclick=()=>{d.classList.add('off');setTimeout(()=>{d.remove();res()},250)},600);
  });
}
const vib=p=>{try{if(S&&S.sound!==false&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
function showResult(xp,b,a,newT,gear,notes,newS=[]){
  if(stageOf(a)>stageOf(b)&&!showResult.cut){
    const i=stageOf(a);
    showResult.cut=1;
    cutin({kicker:'昇格！',title:rankOf(a),color:RANK_COL[i],L:a,i,lines:[`📍 練習場所：<b>${STAGES[i].name}</b>`,`🏠 新しい部屋：<b>${ROOMS[i].name}</b>`,`⚔️ 新しいライバル：${rivalImg(i,'rvmini')}<b>${PLACE_RIVALS[i].name}</b>`]})
      .then(()=>{showResult(xp,b,a,newT,gear,notes,newS);showResult.cut=0});
    return;
  }
  const up=a>b, awk=stageOf(a)>stageOf(b);
  sfx(awk?'stage':up?'level':'ok');
  if(up){confetti();vib([30,30,60])}
  let items=notes.map(n=>`<li>${n}</li>`).join('');
  newS.forEach(k=>items+=`<li>スキル習得：<span class="skchip ${k.tier}">${k.name}</span></li>`);
  newT.forEach(t=>items+=`<li>称号ゲット：${t.ic} ${t.name}</li>`);
  document.getElementById('ovbox').innerHTML=`
    <div class="star">${boltImg(awk?'trophy':up?'joy':newT.length||newS.length?'wow':'cheer','big')}</div>
    <h2 class="${up?'lvtitle':''}">${awk?'昇格！':up?'レベルアップ！':xp?'+'+xp+' EXP':'習得！'}</h2>
    ${up?`<div class="lvflip"><span class="old">Lv.${b}</span><span class="arrow">▶</span><span class="new">Lv.${a}</span></div><p class="sub">+${xp} EXP</p>`:'<p class="sub">よくがんばったね！</p>'}
    <ul>${items}</ul>
    <button class="btn" onclick="document.getElementById('ov').classList.remove('show')">やったね！</button>`;
  document.getElementById('ov').classList.add('show');
}

const TP={lift1:s=>(s.best.lift||0)/10,lift2:s=>(s.best.lift||0)/50,lift3:s=>(s.best.lift||0)/100,
  drib1:s=>(rt(s,'dribble')-40)/20,drib2:s=>(rt(s,'dribble')-40)/35,speed1:s=>(rt(s,'speed')-40)/20,agi1:s=>(rt(s,'agility')-40)/20,pow1:s=>(rt(s,'power')-40)/20,
  run1:s=>(rt(s,'stamina')-40)/20,bal1:s=>(rt(s,'balance')-40)/20,kick1:s=>(rt(s,'kick')-40)/20,iq1:s=>(rt(s,'iq')-40)/20,shoot2:s=>(s.best.shoot||0)/8,
  ovr70:s=>(ovr(s)-40)/30,days7:s=>practiceDays(s)/7,days30:s=>practiceDays(s)/30,rest:s=>s.logs.filter(l=>l.rest).length/3,quest10:s=>(s.qcount||0)/10,
  boss1:s=>(s.bossWins||0),boss5:s=>(s.bossWins||0)/5,ace:s=>lv(s.xp).L/10,legend:s=>lv(s.xp).L/20};
function collection(){
  const items=SHOP.flatMap(c=>c.items);const L=lv(S.xp).L;
  const have=S.titles.length+SKILLS.filter(k=>(S.skills||[]).includes(k.name)).length+STAGES.filter(x=>L>=x.lv).length+items.filter(x=>(S.inv||[]).includes(x.id)).length;
  const all=TITLES.length+SKILLS.length+STAGES.length+items.length;
  return {have,all,p:Math.round(have/all*100)};
}
function skillBoard(){
  const got=S.skills||[];
  return Object.entries(SKILL_TIER).map(([t,T])=>{
    const L=SKILLS_ALL.filter(k=>k.tier===t&&(!k.hide||got.includes(k.name)));
    return `<h3 class="skhead ${t}">${T.ic} ${T.name}　<small>${L.filter(k=>got.includes(k.name)).length}/${L.length}</small></h3>
    <div class="skgrid">${L.map(k=>{const ok=got.includes(k.name), pr=skillProg(S,k);
      return ok?`<div class="skchip ${t}">${k.name}</div>`
        :`<div class="skchip lock"><b>？？？</b><small>${k.how}</small>${pr!=null?`<span class="tprog"><i style="width:${pr*100}%"></i></span>`:''}</div>`}).join('')}</div>`}).join('');
}
/* ===== 選手カードを画像で保存（保護者確認つき。画像は端末の中で作り、外部には送らない） ===== */
const CARD_SKY=[['#7cc6ff','#6cbf4f'],['#8fd0ff','#c9a46a'],['#5fb3ff','#4fa944'],['#ffb37a','#5cb848'],['#6fbfff','#b8915a'],['#0b1a3a','#20a34a'],['#3d8fe0','#2f9e4f'],['#050b1f','#2fa84f']];
const loadImg=src=>new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src});
async function makeCardImage(){
  const W=1080,H=1350, cv=document.createElement('canvas'); cv.width=W; cv.height=H; const g=cv.getContext('2d');
  try{await document.fonts.ready}catch(e){}
  const L=lv(S.xp).L, i=stageOf(L), c=dressed(S), col=RANK_COL[i];
  // 背景：練習場所の絵（なければ空と地面）
  const bg=await loadImg(`img/stages/stage-${i+1}.webp`);
  if(bg){const sc=Math.max(W/bg.width,H/bg.height);g.drawImage(bg,(W-bg.width*sc)/2,(H-bg.height*sc)/2,bg.width*sc,bg.height*sc)}
  else{const [sky,gr]=CARD_SKY[i];let gd=g.createLinearGradient(0,0,0,H);gd.addColorStop(0,sky);gd.addColorStop(.55,i===5||i===7?'#2a4a8a':'#ffffff');gd.addColorStop(.551,gr);gd.addColorStop(1,'#0b2a14');g.fillStyle=gd;g.fillRect(0,0,W,H)}
  // 光
  const rg=g.createRadialGradient(W/2,H*.42,40,W/2,H*.42,W*.7); rg.addColorStop(0,'rgba(255,255,255,.35)'); rg.addColorStop(1,'rgba(0,0,0,.45)'); g.fillStyle=rg; g.fillRect(0,0,W,H);
  // 背番号
  g.font='italic 520px "Dela Gothic One"'; g.textAlign='center'; g.strokeStyle='rgba(255,255,255,.22)'; g.lineWidth=6; g.strokeText(String(c.num||''),W*.6,H*.62);
  // キャラ
  let ch=null;
  const av=c.avatar||defaultAvatar(c); ch=await loadImg(`img/chars/${av}_${i+1}.webp`)||await loadImg(`img/chars/${av}.webp`);
  if(ch){const h=H*.62, w=ch.width*h/ch.height; g.shadowColor='rgba(0,0,0,.5)'; g.shadowBlur=30; g.drawImage(ch,(W-w)/2,H*.16,w,h); g.shadowBlur=0}
  // 下の帯
  let gb=g.createLinearGradient(0,H*.78,W,H); gb.addColorStop(0,'rgba(5,10,25,.92)'); gb.addColorStop(1,'rgba(5,10,25,.98)'); g.fillStyle=gb; g.fillRect(0,H*.78,W,H*.22);
  g.fillStyle=col; g.fillRect(0,H*.78,W,10);
  g.textAlign='left'; g.fillStyle='#fff'; g.font='96px "Dela Gothic One"'; g.fillText(S.c.name,60,H*.78+130);
  g.font='bold 44px "Noto Sans JP"'; g.fillStyle='#cfe0ff'; g.fillText(`Lv.${L}　${rankOf(L)}　${jobOf(S).name}`,60,H*.78+205);
  const top=NICKS.map(N=>({N,x:nickOf(S,N)})).sort((a,b)=>b.x.i-a.x.i)[0];
  g.font='bold 40px "Noto Sans JP"'; g.fillStyle='#ffd54a'; g.fillText(`二つ名：${top.x.t}`,60,H*.78+262);
  // 左上：総合
  g.font='italic 170px "Dela Gothic One"'; g.fillStyle='#fff'; g.shadowColor=col; g.shadowBlur=30; g.fillText(String(ovr(S)),50,200); g.shadowBlur=0;
  g.font='bold 40px "Noto Sans JP"'; g.fillText('総合',60,250);
  // 右上：場所
  g.textAlign='right'; g.font='bold 40px "Noto Sans JP"'; g.fillStyle='rgba(0,0,0,.45)'; const tw=g.measureText(`📍 ${STAGES[i].name}`).width; g.fillRect(W-60-tw-24,60,tw+48,64); g.fillStyle='#fff'; g.fillText(`📍 ${STAGES[i].name}`,W-60,107);
  // アプリ名
  g.font='34px "Dela Gothic One"'; g.fillStyle='rgba(255,255,255,.8)'; g.fillText('れんしゅうクエスト',W-50,H-40);
  // ふち
  g.strokeStyle=col; g.lineWidth=18; g.strokeRect(9,9,W-18,H-18);
  return cv;
}
async function saveCardImage(){
  if(!await parentGate())return;
  const cv=await makeCardImage(), name=`renshu-quest-${today()}.png`;
  if(PL.Filesystem&&PL.Share){
    try{const w=await PL.Filesystem.writeFile({path:name,data:cv.toDataURL('image/png').split(',')[1],directory:'CACHE'});await PL.Share.share({title:'選手カード',files:[w.uri]})}catch(e){}
    return;
  }
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
  const file=new File([blob],name,{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'選手カード'});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  dialog({icon:'📸',title:'選手カードを保存しました',msg:'写真やファイルのアプリから見られます。'});
}
function statusView(){
  const {L,r,n}=lv(S.xp), J=jobOf(S), w=wear(S), c=norm(S.c);
  const item=(cat,id)=>(SHOP.find(x=>x.cat===cat).items.find(i=>i.id===id)||{}).name||'—';
  const got=SKILLS_ALL.filter(k=>(S.skills||[]).includes(k.name)).sort((a,b)=>'gold,blue,green'.indexOf(a.tier)-'gold,blue,green'.indexOf(b.tier));
  return `<div class="wrap stv">
    <div class="row" style="margin:4px 0 10px;justify-content:space-between"><button class="chip mini" onclick="go('home')">‹ ホーム</button><button class="chip mini gold" onclick="saveCardImage()">📸 選手カードを保存</button></div>
    <div class="dqwin stv-top">
      <div class="stv-l">
        <div class="stv-name">${esc(c.name)}</div>
        <div>${rankTag(L,'stv-rank')}</div>
        <div class="stv-row"><span>職業</span><b>${J.name}</b></div>
        <div class="stv-row"><span>レベル</span><b>${L}</b></div>
        <div class="stv-row"><span>EXP</span><b>${S.xp}</b></div>
        <div class="stv-row"><span>次まで</span><b>${n-r}</b></div>
        <div class="stv-row"><span>総合</span><b>${ovr(S)}</b></div>
        <div class="stv-row"><span>コイン</span><b>${S.coin||0}</b></div>
      </div>
      <div class="stv-r">${SPORT.stats.map(x=>{const v=rt(S,x.id);return `<div class="stv-st"><span>${x.name}</span>${gradeTag(v)}<b>${v}</b></div>`}).join('')}</div>
    </div>
    <div class="dqwin stv-bot">
      <div class="stv-char">${cardView(S,L,stageOf(L),{mini:1})}</div>
      <div class="stv-eq">
        <div class="stv-eqh">そうび</div>
        <div class="stv-row"><span>⚽ ボール</span><b>${item('ball',w.ball)}</b></div>
        <div class="stv-row"><span>👟 スパイク</span><b>${item('boot',w.boot)}</b></div>
        <div class="stv-row"><span>👕 ユニフォーム</span><b>${item('kit',w.kit)}</b></div>
        <div class="stv-row"><span>🏟️ 背景</span><b>${item('bg',w.bg)}</b></div>
        <button class="chip mini" onclick="go('wardrobe')" style="margin-top:8px">着せ替え ›</button>
      </div>
    </div>
    <div class="dqwin"><div class="stv-eqh">二つ名</div>
      <div class="nicklist">${NICKS.map(N=>{const x=nickOf(S,N);return `<div class="nick"><span class="nic">${N.ic}</span><span class="nmain"><small>${N.name}</small><b>${x.t}</b></span><span class="nlv">${'★'.repeat(x.i+1)}<i>${'★'.repeat(7-x.i)}</i></span>${x.next!=null?`<span class="nnext">次まで あと${x.next-x.cur}${x.unit||''}</span>`:'<span class="nnext">最高！</span>'}</div>`}).join('')}</div>
      <p class="sub" style="margin:8px 0 0">能力の分野は能力ランク（G〜S）で、練習の分野はその練習をした回数で上がるよ。</p></div>
    <div class="dqwin"><div class="stv-eqh">個人技スキル　<small>${got.length} / ${SKILLS.length}</small></div>
      <div class="skgrid">${got.length?got.map(k=>`<div class="skchip ${k.tier}">${k.name}</div>`).join(''):'<p class="sub" style="margin:4px 0">まだ習得していないよ。練習を続けてみよう！</p>'}</div>
      <button class="chip mini" onclick="go('skill')" style="margin-top:10px">スキル一覧 ›</button></div>
    <div class="dqwin"><div class="stv-eqh">能力ランクの見かた</div>
      <p class="sub" style="margin:4px 0 0;line-height:1.9">${[['G・F',0],['E・D',1],['C',2],['B',3],['A',4],['S',5]].map(([g,i])=>`<span class="medal ${MEDALS[i].k} sm">${MEDALS[i].name}</span> ${g}`).join('　')}</p></div>
  </div>`;
}
/* スキル画面：職業・スキル・カード・称号を、上の切りかえボタンで1つずつ見せる（スマホで長くならないように） */
const SGRPS=[{id:'job',ic:'⚽',name:'職業'},{id:'skill',ic:'✨',name:'スキル'},{id:'card',ic:'🃏',name:'カード'},{id:'title',ic:'🏅',name:'称号'}];
let sgrp='skill';
function titlesView(){
  const got=S.titles.length, C=collection(), on=id=>sgrp===id;
  return `<div class="wrap">
    <div class="card collcard"><h3>📚 コレクション率</h3><div class="row" style="margin-top:6px"><div class="xpbar" style="flex:1;margin:0"><i style="width:${C.p}%"></i></div><b style="color:var(--gold2);font-size:20px">${C.p}%</b></div>
      <p class="sub" style="margin:6px 0 0">称号・スキル・カード・アイテム　${C.have} / ${C.all}</p></div>
    <div class="gtabs sgtabs">${SGRPS.map(g=>`<button class="gtab ${on(g.id)?'on':''}" data-sg="${g.id}"><span>${g.ic}</span><b>${g.name}</b></button>`).join('')}</div>
    ${on('job')?`<h2 style="margin:8px 0 4px">職業（転職）</h2>
    <p class="sub" style="margin:0 0 12px">職業に合った能力が伸びやすくなるよ（基本職×1.1・上級職×1.25）。上級職は条件を満たすと転職できる。</p>
    <div class="tlist">${JOBS.map(j=>{const ok=!j.ok||j.ok(S), on=(S.job||'none')===j.id;
      const grow=j.all?'すべての能力':j.stats.map(statName).join('・')||'特になし';
      return ok?`<button class="t ${on?'eq':''}" data-job="${j.id}" style="font:inherit;text-align:left;cursor:pointer;color:inherit"><span class="ic">${j.up?'👑':j.id==='none'?'🔰':'⚽'}</span><span><b>${j.name}${j.up?' <small class="upj">上級職</small>':''}</b><span class="sub">${on?'✔ 今の職業':'伸びやすい：'+grow}</span></span></button>`
      :`<div class="t lock"><span class="ic">🔒</span><span><b>${j.name} <small class="upj">上級職</small></b><span class="sub">条件：${j.how}</span></span></div>`}).join('')}</div>`:''}
    ${on('skill')?`<h2 style="margin:8px 0 4px">個人技スキル</h2>
    <p class="sub" style="margin:0 0 10px">同じ練習を続けたり、能力を上げたりすると技を習得できるよ。${(S.skills||[]).length} / ${SKILLS.length}</p>
    ${skillBoard()}`:''}
    ${on('card')?`<h2 style="margin:8px 0 4px">成長カード</h2>
    <p class="sub" style="margin:0 0 12px">家の庭から満員のスタジアムまで。レベルが上がると次の練習場所へ。</p>
    <div class="cgrid">${STAGES.map((r,i)=>cardView(S,r.lv,i,{mini:1,locked:lv(S.xp).L<r.lv})).join('')}</div>`:''}
    ${on('title')?`<h2 style="margin:8px 0 4px">称号</h2>
    <p class="sub" style="margin:0 0 12px">${got} / ${TITLES.length}  獲得。タップでカードに表示する称号を選べるよ。</p>
    <div class="tlist">${TITLES.map(t=>{const g=has(S,t.id);
      return g?`<button class="t ${S.eq===t.id?'eq':''}" data-eq="${t.id}" style="font:inherit;text-align:left;cursor:pointer;color:inherit"><span class="ic">${t.ic}</span><span><b>${t.name}</b><span class="sub">${S.eq===t.id?'✔ 表示中':t.how}</span></span></button>`
      :`<div class="t lock"><span class="ic">🔒</span><span style="flex:1"><b>？？？</b><span class="sub">${t.how}</span>${TP[t.id]?`<span class="tprog"><i style="width:${Math.max(0,Math.min(100,TP[t.id](S)*100))}%"></i></span>`:''}</span></div>`}).join('')}</div>`:''}
  </div>`;
}

const WEEK_GOAL=4;
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function weekDays(){const w=weekKey(), t=today();return new Set(S.logs.filter(l=>!l.rest&&l.date>=w&&l.date<=t).map(l=>l.date)).size}
function streak(){ // 練習か 宿屋の日が 続いた日数（休養日でも 途切れない）
  const days=new Set([...S.logs.map(l=>l.date),...(S.frozen||[])]); const d=new Date(); if(!days.has(ds(d)))d.setDate(d.getDate()-1);
  let n=0; while(days.has(ds(d))){n++;d.setDate(d.getDate()-1)} return n;
}
function weekCard(){
  const n=weekDays();
  return `<div class="card"><h3>📅 今週の目標：${WEEK_GOAL}日練習する</h3>
    <div class="wdots">${Array.from({length:WEEK_GOAL},(_,i)=>`<i class="${i<n?'on':''}">${i<n?'⚽':''}</i>`).join('')}<span>${Math.min(n,WEEK_GOAL)}/${WEEK_GOAL}日</span></div>
    <p class="sub" style="margin:6px 0 0">${n>=WEEK_GOAL?'🎉 今週の目標達成！':'達成すると 50 EXP・🪙100'}　🔥 継続 ${streak()}日（宿屋の日もOK）　🧿 お守り ${S.charm??1}個</p></div>`;
}
let calOff=0;
function calendarCard(){
  const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+calOff);
  const y=d.getFullYear(), mo=d.getMonth(), first=(d.getDay()+6)%7, days=new Date(y,mo+1,0).getDate(), pre=`${y}-${String(mo+1).padStart(2,'0')}-`;
  const by={}; S.logs.forEach(l=>{if(l.date.startsWith(pre)){const k=+l.date.slice(8);by[k]=by[k]||{min:0,rest:false,note:false};if(noteOf(l))by[k].note=true;if(l.rest)by[k].rest=true;else by[k].min+=l.min}});
  const pd=Object.values(by).filter(x=>x.min>0).length, tm=Object.values(by).reduce((a,x)=>a+x.min,0), td=today();
  let cells='';
  for(let i=0;i<first;i++)cells+='<span></span>';
  for(let k=1;k<=days;k++){const v=by[k], key=pre+String(k).padStart(2,'0');
    const lvl=!v||!v.min?0:v.min<30?1:v.min<60?2:3;
    const T=key<=td?'button':'span';   // 先の日付は 押せない
    cells+=`<${T} class="cd l${lvl} ${key===td?'today':''}" ${key<=td?`onclick="openDay('${key}')" aria-label="${mo+1}月${k}日を開く"`:''}>${k}${v&&v.rest?'<i>🏨</i>':''}${v&&v.note?'<i class="cnote">📓</i>':''}</${T}>`}
  return `<div class="card"><div class="row" style="justify-content:space-between"><button class="chip mini" data-cal="-1">‹</button><h3>${y}年${mo+1}月</h3><button class="chip mini" data-cal="1" ${calOff>=0?'disabled':''}>›</button></div>
    <div class="cal"><b>月</b><b>火</b><b>水</b><b>木</b><b>金</b><b class="sat">土</b><b class="sun">日</b>${cells}</div>
    <div class="calleg"><span class="cd l1"></span>30分未満 <span class="cd l2"></span>60分未満 <span class="cd l3"></span>60分以上 🏨宿屋 <span>📓ノート</span></div>
    <p class="sub" style="margin:6px 0 0">日付を押すと、前の日の練習やノートも記入できるよ</p>
    <p class="sub" style="margin:6px 0 0">この月の練習：<b style="color:var(--ink)">${pd}日・${tm}分</b></p></div>`;
}
function logView(){
  const total=S.logs.filter(l=>!l.rest).reduce((a,l)=>a+l.min,0);
  return `<div class="wrap">
    <h2 style="margin:8px 0 12px">がんばりの記録</h2>
    ${weekCard()}
    ${calendarCard()}
    <div class="card row" style="justify-content:space-around;text-align:center">
      <div><div class="big">${practiceDays(S)}</div><div class="sub">練習した日</div></div>
      <div><div class="big">${total}</div><div class="sub">合計（分）</div></div>
    </div>
    ${notesCard()}
    <div class="card"><h3>自己ベスト</h3>
      ${SPORT.menus.filter(m=>m.rec&&(!m.hide||S.best[m.id]!=null)).map(m=>`<div class="log"><span>${m.name}：${m.rec}</span><b>${S.best[m.id]!=null?S.best[m.id]+m.unit:'—'}</b></div>`).join('')}
    </div>
    <div class="card"><h3>最近の練習</h3>
      ${S.logs.length?S.logs.slice(0,30).map(l=>{const m=SPORT.menus.find(x=>x.id===l.menu);
        return `<div class="log"><span>${l.date.slice(5).replace('-','/')}　${l.rest?'🏨 休養日':(m?m.name:'練習')+' '+l.min+'分'}${l.rec!=null?'（記録 '+l.rec+'）':''}${noteOf(l)?' 📓':''}</span><span class="xpplus">+${l.xp}</span></div>`}).join('')
      :'<p class="sub">まだ記録がないよ</p>'}
    </div>
  </div>`;
}
async function resetAll(){if(!await parentGate())return;if(await dialog({icon:'⚠️',title:'本当に全部消していい？',msg:'今の選手のキャラ・記録・コインがすべて消えます（ほかの選手は残ります）。元には戻せません。先にバックアップを保存しておくと安心です。',ok:'全部消す',cancel:'やめる',danger:true})){try{localStorage.removeItem(KEY)}catch(e){}if(PL.Preferences)PL.Preferences.remove({key:KEY}).catch(()=>{});if(PL.LocalNotifications)PL.LocalNotifications.cancel({notifications:[1,2,3,4,5,6,7].map(id=>({id}))}).catch(()=>{});S=null;ed=null;render()}}
let shopCat=0, wardCat=0;
const ITEM_DESC={ball:'練習で使うボール。カードのキャラが持つよ',boot:'足元をかっこよく',kit:'特別なデザインのユニフォーム',bg:'ホームの部屋のまわりと、選手カードの背景が変わるよ'};
function shopView(){
  const C=SHOP[shopCat], coin=S.coin||0;
  const items=C.items.filter(x=>x.price>0);
  return `<div class="shop">
    <div class="shophead">
      <div class="awning"></div>
      <div class="sign">⚽ サッカーショップ</div>
      <div class="clerk"><span class="clerkic">🧑‍💼</span><p>いらっしゃい！ 練習でためたコインで 好きな用具と交換できるよ。</p></div>
    </div>
    <div class="wrap" style="padding-top:10px">
      <div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="chip mini" onclick="go('home')">‹ ホーム</button><span class="coin">🪙 ${coin}</span></div>
      <div class="tabs" style="margin-bottom:12px">${SHOP.map((x,i)=>`<button class="chip ${i===shopCat?'on':''}" data-sc="${i}">${x.name}</button>`).join('')}</div>
      <div class="shelf">${items.map(it=>{const own=S.inv.includes(it.id);
        return `<button class="goods ${own?'sold':''}" data-buy="${it.id}"><div class="gicon">${itemIcon(C.cat,it)}</div><b>${it.name}</b>${own?'<span class="tag own">購入済み</span>':`<span class="tag ${coin<it.price?'short':''}">🪙 ${it.price}</span>`}</button>`}).join('')}</div>
      <button class="btn ghost" onclick="go('wardrobe')" style="margin-top:16px">買ったアイテムは「着せ替え」で使えるよ ›</button>
    </div>
  </div>`;
}
/* ショップで交換：コインを払って持ち物に入れ、そのまま装備する */
function buyItem(cat,id){
  const C=SHOP.find(x=>x.cat===cat), it=C&&C.items.find(x=>x.id===id); wear(S);
  if(!it||!(it.price>0)||S.inv.includes(id)||(S.coin||0)<it.price)return false;
  S.coin-=it.price; S.inv.push(id); save();   // 装備するかは、交換したあとに聞く（wearItem）
  return true;
}
// 持っているアイテムを装備する（ショップで「着替える」を選んだとき）
function wearItem(cat,id){wear(S);if(!S.inv.includes(id))return false;S.wear[cat]=id;save();return true}
// 装備するかを聞くときのことば
const WEAR_ASK={ball:['このボールを使う？','使う'],boot:['このスパイクにはきかえる？','はきかえる'],kit:['このユニフォームに着替える？','着替える'],bg:['この背景に変える？','変える']};
function bindShop(){
  const app=document.getElementById('app'), C=SHOP[shopCat];
  app.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{shopCat=+b.dataset.sc;render()});
  app.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{
    const it=C.items.find(x=>x.id===b.dataset.buy), own=S.inv.includes(it.id), coin=S.coin||0;
    const box=document.getElementById('ovbox');
    box.innerHTML=`<div class="bigicon">${itemIcon(C.cat,it)}</div><h2 style="font-size:24px">${it.name}</h2><p class="sub">${ITEM_DESC[C.cat]}</p>
      ${own?`<p>もう持っているよ</p><button class="btn" id="ovgo">着せ替えで使う</button>`
        :coin>=it.price?`<button class="btn gold" id="ovgo">🪙 ${it.price} で交換する</button>`
        :`<p class="sub">あと <b style="color:var(--champ)">${it.price-coin}</b> コイン。練習してためよう！</p>`}
      <button class="btn ghost" id="ovno" style="margin-top:10px">やめる</button>`;
    document.getElementById('ov').classList.add('show');
    document.getElementById('ovno').onclick=()=>document.getElementById('ov').classList.remove('show');
    const g=document.getElementById('ovgo');
    if(g) g.onclick=()=>{
      if(own){document.getElementById('ov').classList.remove('show');wardCat=shopCat;go('wardrobe');return}
      if(!buyItem(C.cat,it.id))return;
      sfx('coin');
      box.innerHTML=`<div class="star">🛍️</div><h2>交換完了！</h2><div class="bigicon">${itemIcon(C.cat,it)}</div><p><b>${it.name}</b> を手に入れた！<br>${WEAR_ASK[C.cat][0]}</p>
        <button class="btn gold" id="ovwear">${WEAR_ASK[C.cat][1]}</button><button class="btn ghost" id="ovno2" style="margin-top:10px">あとで（ショップに戻る）</button>`;
      document.getElementById('ovwear').onclick=()=>{wearItem(C.cat,it.id);document.getElementById('ov').classList.remove('show');go('home')};
      document.getElementById('ovno2').onclick=()=>{document.getElementById('ov').classList.remove('show');render()};
    };
  });
}
function wardrobeView(){
  const C=SHOP[wardCat], w=wear(S), L=lv(S.xp).L;
  const own=C.items.filter(x=>S.inv.includes(x.id));
  return `<div class="wrap">
    <div class="row" style="justify-content:space-between;margin:4px 0 10px"><button class="chip mini" onclick="go('settings')">‹ 設定</button><h2 style="margin:0">着せ替え</h2><button class="chip mini" onclick="go('shop')">ショップ ›</button></div>
    <div class="wardprev">${cardView(S,L,stageOf(L))}</div>
    <div class="tabs" style="margin:14px 0 12px">${SHOP.map((x,i)=>`<button class="chip ${i===wardCat?'on':''}" data-wc="${i}">${x.name}</button>`).join('')}</div>
    <div class="shelf">${own.map(it=>`<button class="goods ${w[C.cat]===it.id?'wearing':''}" data-wear="${it.id}"><div class="gicon">${itemIcon(C.cat,it)}</div><b>${it.name}</b>${w[C.cat]===it.id?'<span class="tag own">装備中</span>':''}</button>`).join('')}</div>
    ${own.length<C.items.length?`<p class="sub" style="text-align:center;margin-top:12px">ほかの${C.name}は ショップで交換できるよ</p>`:''}
  </div>`;
}
function bindWardrobe(){
  const app=document.getElementById('app'), C=SHOP[wardCat];
  app.querySelectorAll('[data-wc]').forEach(b=>b.onclick=()=>{wardCat=+b.dataset.wc;render()});
  app.querySelectorAll('[data-wear]').forEach(b=>b.onclick=()=>{S.wear[C.cat]=b.dataset.wear;save();const y=window.scrollY;render();window.scrollTo(0,y)});
}
/* ===== 保護者レポート・応援メッセージ ===== */
async function openReport(){if(await parentGate())go('report')}
function mondayOf(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function reportView(){
  const W=[];
  for(let i=3;i>=0;i--){const st=mondayOf(new Date());st.setDate(st.getDate()-7*i);const en=new Date(st);en.setDate(en.getDate()+6);
    const a=ds(st), b=ds(en), L=S.logs.filter(l=>l.date>=a&&l.date<=b);
    W.push({label:`${st.getMonth()+1}/${st.getDate()}〜`,days:new Set(L.filter(l=>!l.rest).map(l=>l.date)).size,min:L.reduce((t,l)=>t+(l.min||0),0),rest:L.filter(l=>l.rest).length})}
  const maxM=Math.max(60,...W.map(w=>w.min));
  const from=new Date();from.setDate(from.getDate()-27);const f=ds(from);
  const R=S.logs.filter(l=>!l.rest&&l.date>=f);
  const byCat={};R.forEach(l=>{const m=menuOf(l.menu);const c=m?m.cat:'game';byCat[c]=(byCat[c]||0)+l.min});
  const tot=Object.values(byCat).reduce((a,b)=>a+b,0)||1;
  const catCol={phy:'#7be3a6',tec:'#e8c15a',iq:'#8fb4ff',game:'#ff9a7a'};
  const weak=CATS.filter(c=>!byCat[c.id]).map(c=>c.name);
  const pb=R.filter(l=>l.pb).length;
  return `<div class="wrap">
    <div class="row" style="justify-content:space-between;margin:4px 0 10px"><button class="chip mini" onclick="go('settings')">‹ 設定</button><h2 style="margin:0">保護者レポート</h2><span></span></div>
    <div class="card"><h3>直近4週間の練習</h3>
      <svg viewBox="0 0 320 150" style="width:100%;display:block;margin-top:8px">${W.map((w,i)=>{const h=w.min/maxM*100,x=20+i*76;
        return `<rect x="${x}" y="${115-h}" width="44" height="${h}" rx="4" fill="url(#rg)"/><text x="${x+22}" y="${108-h}" text-anchor="middle" font-size="11" fill="#f3dc8f" font-weight="700">${w.min}分</text><text x="${x+22}" y="132" text-anchor="middle" font-size="10" fill="#8e9ab3">${w.label}</text><text x="${x+22}" y="146" text-anchor="middle" font-size="10" fill="#eef2fa">${w.days}日${w.rest?`・休${w.rest}`:''}</text>`}).join('')}
        <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dc8f"/><stop offset="1" stop-color="#b8901f"/></linearGradient></defs><path d="M10 115H310" stroke="rgba(255,255,255,.15)"/></svg>
      <p class="sub" style="margin:4px 0 0">目安：週4日前後・1日60分程度まで。休養日も大切です。</p>
    </div>
    <div class="card"><h3>練習のバランス（直近4週間）</h3>
      <div class="balbar">${CATS.map(c=>byCat[c.id]?`<i style="width:${byCat[c.id]/tot*100}%;background:${catCol[c.id]}"></i>`:'').join('')}</div>
      <div class="legend" style="margin:8px 0 0">${CATS.map(c=>`<span><i style="background:${catCol[c.id]}"></i>${c.name} ${Math.round((byCat[c.id]||0)/tot*100)}%</span>`).join('')}</div>
      ${R.length&&weak.length?`<p class="sub" style="margin:8px 0 0">💡 最近「${weak.join('・')}」の練習がありません。声をかけてみてください。</p>`:''}
    </div>
    <div class="card"><h3>がんばりのポイント</h3>
      <div class="log"><span>自己ベスト更新（4週間）</span><b>${pb}回</b></div>
      <div class="log"><span>今週の目標（週${WEEK_GOAL}日）</span><b>${weekDays()}/${WEEK_GOAL}日</b></div>
      <div class="log"><span>継続日数（休養日を含む）</span><b>${streak()}日</b></div>
      <div class="log"><span>現在のHP（疲れ具合）</span><b>${Math.round(S.hp??100)}/100</b></div>
    </div>
    <div class="card"><h3>📣 応援メッセージを送る</h3>
      <p class="sub" style="margin:4px 0 8px">次にアプリを開いたとき、ホームに表示されます。</p>
      <textarea id="pmsg" maxlength="80" rows="3" placeholder="例：今週もよくがんばったね！ 日曜日の試合楽しみにしてるよ">${esc((S.pmsg&&!S.pmsg.read&&S.pmsg.t)||'')}</textarea>
      <label class="row" style="margin:10px 0;font-size:14px"><input type="checkbox" id="pgift" ${S.pgift===weekKey()?'disabled':''}> ごほうびに 🪙50 をつける（週1回まで）</label>
      <button class="btn gold" id="psend">送る</button>
    </div>
  </div>`;
}
function bindReport(){
  document.getElementById('psend').onclick=()=>{
    const t=document.getElementById('pmsg').value.trim();
    if(!t){dialog({icon:'✏️',title:'メッセージを入力してください'});return}
    const g=document.getElementById('pgift'); const gift=g&&g.checked&&!g.disabled;
    S.pmsg={t,date:today(),read:false,gift:gift?50:0}; if(gift)S.pgift=weekKey();
    save(); dialog({icon:'📣',title:'送りました',msg:'お子さんが次にホームを開いたときに表示されます。'}).then(()=>go('home'));
  };
}
function parentMsgCard(){
  const m=S.pmsg; if(!m||m.read)return '';
  return `<div class="card pmsgcard"><h3>📣 おうちの人から</h3><p style="margin:8px 0 12px;line-height:1.7;font-weight:700">${esc(m.t)}</p>${m.gift?`<p class="sub" style="margin:0 0 10px">ごほうび 🪙${m.gift} つき！</p>`:''}<button class="btn gold" id="pread">ありがとう！</button></div>`;
}
/* ===== 選手の切りかえ（兄弟で使う） ===== */
function switchProfile(id){
  const m=profMeta(); if(m.cur===id){go('home');return}
  if(S)save(); m.cur=id; saveMeta(m); KEY=profKey(id);
  S=null; ed=null; noteTmp=null; noteAll=false; draft={menu:null,min:5,rec:''}; load(); tab='home'; render(); remindSoon();
  if(S)dialog({icon:'👋',title:`${esc(S.c.name)}に切りかえたよ`,msg:'練習の記録は選手ごとに別々に保存されます。'});
}
function addProfile(){
  const m=profMeta(); if(m.list.length>=MAX_PROF){dialog({icon:'👥',title:`選手は${MAX_PROF}人までです`});return}
  const id=Math.max(...m.list.map(x=>x.id))+1; m.list.push({id}); saveMeta(m); switchProfile(id);
}
async function deleteProfile(id){
  const m=profMeta(), x=m.list.find(p=>p.id===id); if(!x||m.list.length<2)return;
  if(!await parentGate())return;
  if(!await dialog({icon:'⚠️',title:`「${esc(x.name||'名前なし')}」を消していい？`,msg:'この選手の記録がすべて消えます。元には戻せません。',ok:'消す',cancel:'やめる',danger:true}))return;
  try{localStorage.removeItem(profKey(id))}catch(e){} if(PL.Preferences)PL.Preferences.remove({key:profKey(id)}).catch(()=>{});
  m.list=m.list.filter(p=>p.id!==id); if(m.cur===id){m.cur=m.list[0].id}
  saveMeta(m); KEY=profKey(m.cur); S=null; ed=null; load(); tab='settings'; render();
}
function profilesCard(){
  const m=profMeta();
  return `<div class="card"><h3>選手の切りかえ（兄弟で使う）</h3>
    <p class="sub" style="margin:6px 0 8px">1台のスマホで${MAX_PROF}人まで。記録は選手ごとに別々です。</p>
    ${m.list.map(x=>`<div class="profrow ${x.id===m.cur?'on':''}"><button class="setrow" onclick="switchProfile(${x.id})"><span>${x.av?`<img src="img/chars/${x.av}.webp" alt="">`:'👤'} ${esc(x.name||'（作成中）')}${x.lv?` <small>Lv.${x.lv}</small>`:''}</span><span class="arr">${x.id===m.cur?'✔ 使用中':'切りかえ'}</span></button>${m.list.length>1?`<button class="profdel" onclick="deleteProfile(${x.id})" aria-label="消す">✕</button>`:''}</div>`).join('')}
    ${m.list.length<MAX_PROF?`<button class="setrow" onclick="addProfile()"><span>＋ 新しい選手を追加</span><span class="arr">›</span></button>`:''}
  </div>`;
}
function profChip(){
  const m=profMeta(); if(m.list.length<2)return '';
  return `<button class="profchip" onclick="go('settings')">👥 ${esc(S.c.name)} ▾</button>`;
}
function settingsView(){
  return `<div class="wrap">
    <h2 style="margin:8px 0 12px">設定</h2>
    ${profilesCard()}
    <div class="card"><h3>プロフィール</h3>
      <button class="setrow" onclick="go('edit')"><span>キャラ・名前・背番号を変える</span><span class="arr">›</span></button>
      <button class="setrow" onclick="go('wardrobe')"><span>着せ替え</span><span class="arr">›</span></button>
      <button class="setrow" onclick="go('shop')"><span>ショップ</span><span class="arr">›</span></button>
    </div>
    <div class="card"><h3>保護者の方へ</h3>
      <button class="setrow" onclick="openReport()"><span>保護者レポート・応援メッセージ</span><span class="arr">›</span></button>
      <button class="setrow" onclick="saveCardImage()"><span>選手カードを画像で保存</span><span class="arr">›</span></button>
      <button class="setrow" onclick="openPrivacy()"><span>プライバシーポリシー</span><span class="arr">›</span></button>
    </div>
    <div class="card"><h3>サウンド</h3>
      <button class="setrow" onclick="S.sound=S.sound===false;save();render();sfx('ok')"><span>効果音・振動</span><span class="arr">${S.sound===false?'オフ':'オン'}</span></button>
    </div>
    ${PL.LocalNotifications?`<div class="card"><h3>練習リマインダー</h3>
      <p class="sub" style="margin:6px 0 4px;line-height:1.6">毎日この時間に、ボルトが練習の声かけをします。その日に練習した日は鳴りません。</p>
      <button class="setrow" onclick="setRemind()"><span>通知する時間</span><span class="arr">${S.remind||'オフ'}</span></button>
    </div>`:''}
    ${!NATIVE&&!isStandalone()?`<div class="card"><h3>アプリのように使う</h3>
      <button class="setrow" onclick="showA2hs()"><span>ホーム画面に追加する</span><span class="arr">›</span></button>
    </div>`:''}
    <div class="card"><h3>このアプリについて</h3>
      <button class="setrow" onclick="showLicenses()"><span>ライセンス（使っている素材）</span><span class="arr">›</span></button>
    </div>
    <div class="card"><h3>遊び方</h3>
      <button class="setrow" onclick="showTutorial()"><span>遊び方をもう一度見る</span><span class="arr">›</span></button>
    </div>
    <div class="card"><h3>データ（保護者の方へ）</h3>
      <p class="sub" style="margin:6px 0 4px;line-height:1.6">記録はこの端末の中にだけ保存され、外部には送信されません。機種変更に備えて、ときどきバックアップを保存してください。</p>
      <button class="setrow" onclick="exportData()"><span>バックアップを保存する</span><span class="arr">›</span></button>
      <button class="setrow" onclick="importData()"><span>バックアップから読みこむ</span><span class="arr">›</span></button>
      ${hasUndo()?`<button class="setrow" onclick="undoImport()"><span>読みこむ前の記録に戻す</span><span class="arr">›</span></button>`:''}
      <button class="setrow danger" onclick="resetAll()"><span>最初からやり直す</span><span class="arr">›</span></button>
    </div>
    ${swReg?'<button class="btn ghost" style="font-size:15px" onclick="checkUpdate()">最新バージョンにする</button>':''}
    <p class="sub" style="text-align:center">れんしゅうクエスト ver ${APP_VERSION}<br><small>${COPYRIGHT}</small></p>
  </div>`;
}
/* ===== ライセンス表示（フォントは SIL OFL 1.1、アプリ版の部品 Capacitor は MIT ライセンス。どちらも表示が条件） ===== */
function showLicenses(){
  const box=document.getElementById('ovbox');
  box.innerHTML=`<h2 style="font-size:21px">ライセンス</h2>
    <div class="lic">
      <p><b>フォント</b><br>Noto Sans JP（Copyright 2014-2021 Adobe）／Dela Gothic One（Copyright 2020 The Dela Gothic Project Authors）<br>SIL Open Font License 1.1 で使用しています。全文：<a href="fonts/OFL-NotoSansJP.txt">Noto Sans JP</a>・<a href="fonts/OFL-DelaGothicOne.txt">Dela Gothic One</a></p>
      <p><b>Capacitor</b>（アプリ版の部品）<br>Copyright (c) 2017-present Drifty Co. ／ MIT License</p>
      <pre>${esc(MIT_TEXT)}</pre>
      <p><b>イラスト・文章・プログラム</b><br>${COPYRIGHT}</p>
    </div>
    <button class="btn gold" onclick="closeOv()">とじる</button>`;
  document.getElementById('ov').classList.add('show');
}
const MIT_TEXT=`Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

/* ===== 著作権の表示 ===== */
const COPYRIGHT='© 2026 Yuitowa Lab（れんしゅうクエスト）　イラスト・文章・プログラムの無断転載・複製を禁じます';

/* ===== ホーム画面に追加（Web版だけ）。アプリのように開けて、記録も消えにくくなる ===== */
let a2hsEvt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();a2hsEvt=e});   // Android の Chrome：あとでボタンから出す
function isStandalone(){return !!((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone)}
function a2hsCard(){
  if(NATIVE||isStandalone()||S.a2hsOff||!S.logs.some(l=>!l.rest))return '';   // 最初の練習を記録してから案内する
  return `<div class="card a2hs"><h3>📲 ホーム画面に追加しよう</h3>
    <p class="sub" style="margin:6px 0 10px;line-height:1.6">アプリのようにすぐ開けて、記録も消えにくくなるよ（保護者の方といっしょにやってね）。</p>
    <div class="row"><button class="btn gold" style="flex:2" onclick="showA2hs()">やり方を見る</button><button class="btn ghost" style="flex:1" onclick="S.a2hsOff=1;save();render()">あとで</button></div></div>`;
}
async function showA2hs(){
  if(a2hsEvt){const e=a2hsEvt;a2hsEvt=null;try{e.prompt();const r=await e.userChoice;if(r&&r.outcome==='accepted'){S.a2hsOff=1;save();render()}}catch(err){}return}
  const ua=navigator.userAgent, ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const steps=ios
    ?['Safari（サファリ）で開いているか確かめる','画面の下（または上）の <b>共有ボタン</b>（四角から矢印が出ているマーク）をおす','<b>「ホーム画面に追加」</b>を選んで、右上の「追加」をおす']
    :['Chrome（クローム）で開いているか確かめる','右上の <b>︙</b>（点が3つのマーク）をおす','<b>「ホーム画面に追加」</b>または<b>「アプリをインストール」</b>を選ぶ'];
  await dialog({icon:'📲',title:'ホーム画面に追加する',msg:`<ol style="text-align:left;margin:8px 0;padding-left:1.3em;line-height:1.9">${steps.map(x=>`<li>${x}</li>`).join('')}</ol>ホーム画面のアイコンから開くと、アプリのように使えます。`});
}
function go(t){tab=t;draft.date=null;render();applyUpdate()}   // 前の日の指定が残って、今日の練習が前の日に入らないように
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.tab));
/* ===== アプリの更新 =====
   新しい版が届いたら読みこみ直す。入力中・お知らせ表示中は待って、ホームか設定にいるときだけ */
let swReg=null, updReady=false;
function canReload(){
  if(!S||ed||!['home','settings'].includes(tab))return false;
  if(document.getElementById('ov').classList.contains('show'))return false;
  const a=document.activeElement; return !(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
}
function applyUpdate(){if(updReady&&canReload()){updReady=false;location.reload()}}
async function checkUpdate(){
  try{await swReg.update()}catch(e){await dialog({icon:'📶',title:'確認できませんでした',msg:'インターネットにつながっているか確かめて、もう一度試してね。'});return}
  if(updReady){applyUpdate();return}
  if(!swReg.installing&&!swReg.waiting) dialog({icon:'✅',title:'最新バージョンです',msg:`いまは ver ${APP_VERSION} だよ。`});
}
function startUpdater(){
  const sw=navigator.serviceWorker; let had=!!sw.controller;
  sw.addEventListener('controllerchange',()=>{if(had){updReady=true;applyUpdate()}had=true});
  sw.register('sw.js',{updateViaCache:'none'}).then(r=>{if(!window.Capacitor)swReg=r;
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){r.update().catch(()=>{});applyUpdate()}});
  }).catch(()=>{});
}
/* 予期しないエラーが起きても 固まらないように */
/* 1回目は読みこみ直す。読みこみ直してもすぐまた起きるときは「安全モード」を出して、記録の保存・やり直しを選べるようにする */
let errShown=false;
function onCrash(){
  if(errShown)return; errShown=true;
  let n=0; try{n=+sessionStorage.getItem('rq-crash')||0; sessionStorage.setItem('rq-crash',n+1)}catch(e){}
  try{
    if(n>=1){rescueView();return}
    dialog({icon:'⚠️',title:'問題が発生しました',msg:'アプリを読みこみ直します。記録は保存されています。',ok:'読みこみ直す'}).then(()=>location.reload());
  }catch(e){}
}
window.addEventListener('error',onCrash);
window.addEventListener('unhandledrejection',onCrash);
function rescueView(){
  const box=document.getElementById('ovbox');
  box.innerHTML=`<div class="star">🛟</div><h2 style="font-size:21px">うまく表示できません</h2>
    <p class="sub" style="line-height:1.7">記録のデータをうまく読みこめませんでした。保護者の方は、次のどれかを選んでください。</p>
    <button class="btn gold" id="rsre">もう一度読みこむ</button>
    <button class="btn ghost" id="rsbk" style="margin-top:10px">記録をファイルに保存する</button>
    <button class="btn danger" id="rsrs" style="margin-top:10px">この選手の記録を消して始める</button>
    <p class="sub" style="margin-top:12px;font-size:12px">ver ${APP_VERSION}</p>`;
  document.getElementById('ov').classList.add('show');
  const raw=()=>{let t=null;try{t=localStorage.getItem(KEY)}catch(e){}try{return JSON.parse(t)}catch(e){return t}};
  document.getElementById('rsre').onclick=()=>location.reload();
  document.getElementById('rsbk').onclick=async()=>{if(await parentGate())await saveBackupFile(raw());rescueView()};
  document.getElementById('rsrs').onclick=async()=>{
    if(!await parentGate()){rescueView();return}
    const t=raw(); try{localStorage.setItem(KEY+'-broken',typeof t==='string'?t:JSON.stringify(t));localStorage.removeItem(KEY)}catch(e){}
    if(PL.Preferences)await PL.Preferences.remove({key:KEY}).catch(()=>{});
    try{sessionStorage.removeItem('rq-crash')}catch(e){}
    location.reload();
  };
}
/* Android の「戻る」ボタン：お知らせを閉じる → ホームに戻る → ホームならアプリを裏に下げる（いきなり終わらない） */
function onBack(){
  if(document.getElementById('rsre'))return;   // 安全モード中は何もしない
  if(document.getElementById('ov').classList.contains('show')){
    const bs=[...document.querySelectorAll('#ovbox button')];
    const no=bs.find(b=>/^(dlno|pgno|ovno|noteno)$/.test(b.id))||bs.find(b=>/^(やめる|とじる|閉じる|キャンセル|あとで)/.test(b.textContent.trim()));
    if(no)no.click(); else if(bs.length===1)bs[0].click(); else closeOv();
    return;
  }
  if(!S||tab==='edit'){const c=document.getElementById('edcancel');if(c)c.click();else if(PL.App)PL.App.minimizeApp();return}
  if(tab!=='home'&&tab!=='timer'){go('home');return}   // タイマー中は、うっかり止まらないように画面を変えない
  if(PL.App)PL.App.minimizeApp();
}
if(PL.App)PL.App.addListener('backButton',onBack);
(async()=>{
  await restoreNative();
  load();if(S&&S.timer)tab='timer';render();
  setTimeout(()=>{try{sessionStorage.removeItem('rq-crash')}catch(e){}},8000);   // ちゃんと動いたら、エラーの回数を数え直す
  if(S&&!S.tut){S.tut=1;save()} // 既存ユーザーには 遊び方を 自動では出さない
  remindSoon();
  if(!NATIVE&&'serviceWorker' in navigator&&window.isSecureContext)startUpdater();
  // Web版：ブラウザに「このサイトの記録は自動で消さないで」とお願いする（ホーム画面に追加すると認められやすい）
  if(!NATIVE&&S&&navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{});   // 新しい版を確かめて読みこみ直す（Web版のみ）
})();
