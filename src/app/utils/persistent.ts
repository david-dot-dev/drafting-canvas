const Persistent = {
	load: <T>(key: string, type: T = [] as T): T => JSON.parse(localStorage.getItem(key) ?? JSON.stringify(type)),
	save: <T>(key: string, data: T): void => localStorage.setItem(key, JSON.stringify(data)),
};

export default Persistent;
