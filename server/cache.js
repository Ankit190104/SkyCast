import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 600 }); // 10 minutes TTL

export const getCache = (key) => cache.get(key);
export const setCache = (key, value) => cache.set(key, value);
export const delCache = (key) => cache.del(key);