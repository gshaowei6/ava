const {default: test} = await import(process.env.TEST_AVA_IMPORT_FROM);

const order = [];

for (const title of ['first', 'second', 'third', 'fourth', 'fifth']) {
	test(title, t => {
		order.push(title);
		t.pass();
	});
}

test.after.always(() => {
	console.log(`ORDER:${order.join('|')}`);
});
