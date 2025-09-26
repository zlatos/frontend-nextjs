let bidders = global.bidders || {};
let count = global.count || 101;

export default function handler(req, res) {
  if (req.method === "POST") {
    const { name, phone } = req.body;
    const bidderId = "B" + count++;
    bidders[bidderId] = { name, phone };
    global.bidders = bidders;
    global.count = count;
    res.setHeader("Content-Type", "text/html");
    return res.end(`<h2>Registered! Your Bidder ID is: <span style="color:green">${bidderId}</span></h2><a href='/'>Go to Live</a>`);
  } else {
    res.status(405).end();
  }
}