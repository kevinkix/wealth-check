// All the words. Edit here.
// Order of the six points on the chart, clockwise from the top. t = where this part starts in the satsang, in seconds.
export const W=[
 {k:'internal',n:'Internal',c:'#a99bff',t:724,m:'Know your potential and let it come out, so that you feel fulfilled from within.',tips:[
  ['Write a journal','Ink your thinking every day. It helps you know yourself better, and make your values and goals clear.',1559],
  ['Read and contemplate','You need just one book, or one thought, to transform your life. Find it for yourself.',1641],
  ['Keep a gratitude list','Write down the blessings of today. What you think about expands in your life.',1705],
  ['Watch how you explain things to yourself','Your happiness does not come from the situation. It comes from how you process it.',1091]]},
 {k:'health',n:'Physical',c:'#43dba0',t:1798,m:'Good health gives you a clear mind, and the energy to enjoy the journey and not only the mountaintop.',tips:[
  ['Take up a simple challenge','Drink more water, or walk a little faster. Everything is hard before it is easy.',2096],
  ['Move five times a week','Mix cardio, weights, stretching and yoga, and keep it going even on a holiday.',2256],
  ['Ask your stomach, and not your tongue','Good food starts a chain reaction. Your mood, thinking and responses improve with it.',2382],
  ['Spend time in nature','Go to a forest, the mountains or an ashram. Your moods change and your thinking becomes clear.',2536]]},
 {k:'family',n:'Family',c:'#ff8f8a',t:2590,m:'People are the bricks of your life, and love is the cement that holds them together.',tips:[
  ['Write a letter to someone you love','Thank them, forgive them, or simply tell them how much you care.',2892],
  ['Let go','When you cannot forgive someone, you carry that person on your back. Let go, and feel light.',2954],
  ['Share a meal together','Talk about your day, without advising and without arguing.',3042],
  ['Give quality and quantity time','Children learn from the example of your life, and not from your advice.',3095]]},
 {k:'career',n:'Career',c:'#ffc04a',t:3311,m:'See your career as a mission. Use it to make a difference to yourself, your family and the world.',tips:[
  ['Work with a mission','Do not take your career casually, or leave it to destiny.',3503],
  ['Learn from successful people','Read their lives and talk to them. You see what you are missing, and you get new ideas.',3770],
  ['Make a financial plan','Failing to plan is planning to fail.',3948],
  ['Take calculated risks','Leave your ego aside. The highway to success is in taking risks.',3977]]},
 {k:'adventure',n:'Adventure',c:'#5cc4ff',t:4098,m:'Have fun, stay curious like a child, and step out of your comfort zone so that you grow.',tips:[
  ['Do a micro-adventure every seven days','It does not have to be a bungee jump. It just has to be something different.',4599],
  ['Have fun each day','Place a value on fun, and do not take every game so seriously.',4288],
  ['Grow a hobby','Try music, dance or climbing mountains. Watch different sunsets.',4755],
  ['Explore something new','Travel, meet new people and try a new cuisine. New ideas start flowing.',4855]]},
 {k:'impact',n:'Impact',c:'#ffb3e2',t:5042,m:'Happiness is in making others happy. Leave the world a little better than you found it.',tips:[
  ['Be a Santa Claus for someone','Someone once came into your life and helped you. Today it is your turn.',5109],
  ['Give, even if it is one rupee','Every rupee given for a good cause is worth it.',5380],
  ['Do small, unnoticed acts of kindness','Give your time and effort too. You receive more than you give.',5455],
  ['Stick to your true nature','A flower gives fragrance wherever it is. Let people find peace, love and compassion in you.',5516]]}];
// Paste the WhatsApp group invite link between the quotes. If it is left empty, the button only opens the welcome page.
export const WHATSAPP='https://chat.whatsapp.com/GBNxu0XCKoGK73RUp7iqee?s=cl&p=i&iam=2';
// Where each test is saved. If it is left empty, nothing is saved.
export const SAVE='https://dskzbsdeydcfkcnopgct.supabase.co/functions/v1/wealth-check';
export const VIDEO='https://www.youtube.com/watch?v=_pZcj_2aLQQ';
// w = which wealth the question belongs to (-1 is an opening question and is not scored).
export const Q=[[1,'I eat what is good for me, and not only what tastes good.'],[5,'I often look for chances to make someone’s life better.'],[3,'I keep improving my skills and the way I work.'],[2,'I express my love and care openly to my loved ones.'],
[0,'I give time to knowing myself, and not only the world outside.'],[4,'I make time for fun every day, instead of staying stressed.'],[1,'Even when life is busy, I make time to exercise and rest well.'],
[3,'I treat my career as a mission to make a difference, and not just as a way to earn.'],[5,'Even on a difficult day, I can stay kind.'],[0,'I do not pretend to be someone I am not.'],[4,'I look at the world with curiosity, like a child does.'],
[2,'My loved ones would say that I give them both quality and quantity time.'],[1,'I often spend time in nature to refresh my mind.'],[3,'I have a clear financial plan, and I follow it.'],[5,'Making others happy makes me happy.'],
[0,'When something goes wrong, I look at it in a way that helps me grow, instead of harbouring negativity.'],[4,'I often step out of my comfort zone to grow.'],[2,'I value being kind and loving over being right.']];
// Kept aside. To bring one back, move its line up into Q. The scores adjust by themselves.
// The two opening questions below were never scored (-1)
// [-1,'I have a higher goal in life that truly inspires me, and I am living towards it.']
// [-1,'My values guide my choices, and not what people will say.']
// [2,'I listen to understand people, before I give my opinion.']
// [1,'I consider myself a disciplined person.']
// [3,'I take bold but well-planned risks to grow in my career.']
// [4,'I have a hobby that I truly enjoy.']
// [5,'People feel comfortable and cared for when they are with me.']
// [0,'I take time to notice the good things in my life.']
export const A=['Strongly disagree','Disagree','Neutral','Agree','Strongly agree'];
