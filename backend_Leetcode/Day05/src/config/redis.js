const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'turboquiet-plough-steam-47364.db.redis.io',
        port: 10067
    }
}); 

module.exports = redisClient;

