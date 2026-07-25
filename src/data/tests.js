export const testCatalog = [
 { id:'relationship-radar', title:'恋爱人格雷达', description:'看见你在亲密关系里最自然的表达方式', category:'personality', participants:'12.8 万人测过', tag:'高讨论', theme:'rose', quizId:'love-radar', questionIds:Array.from({length:25},(_,i)=>`q${i+1}`) },
 { id:'heartbeat-boundaries', title:'恋爱占有欲六维测试', description:'读懂在意、确认与边界之间的亲密需求', category:'personality', participants:'8.6 万人测过', tag:'今日热门', theme:'lilac', quizId:'possession', questionIds:Array.from({length:18},(_,i)=>`p${i+1}`) },
 { id:'secure-attachment', title:'依恋型人格测试', description:'探索焦虑与回避之间最舒服的靠近方式', category:'attachment', participants:'6.2 万人测过', tag:'温柔探索', theme:'blue', quizId:'attachment', questionIds:Array.from({length:18},(_,i)=>`a${i+1}`) },
 { id:'couple-frequency', title:'情侣匹配度双人测试', description:'两个人依次作答，看看六种关系频道有多同频', category:'couple', participants:'4.9 万对测过', tag:'双人玩法', theme:'peach', quizId:'couple-frequency', questionIds:Array.from({length:36},(_,i)=>i<18?`ac${i+1}`:`bc${i-17}`) },
 { id:'love-language', title:'你的被爱语言', description:'一句话、一个拥抱，什么最能让你心动？', category:'personality', participants:'3.7 万人测过', tag:'新上线', theme:'rose', questionIds:[] },
 { id:'attachment-weather', title:'依恋天气预报', description:'读懂关系靠近时，你心里的晴雨变化', category:'attachment', participants:'2.8 万人测过', tag:'治愈系', theme:'blue', questionIds:[] },
 { id:'date-chemistry', title:'约会默契小剧场', description:'从日常选择里发现你们的互动节奏', category:'couple', participants:'2.3 万对测过', tag:'一起测', theme:'lilac', questionIds:[] },
];
export const tests = testCatalog;
