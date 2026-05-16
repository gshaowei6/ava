const {default: test} = await import(process.env.TEST_AVA_IMPORT_FROM);

const order = [];

test.serial('serial-a', t => {
	order.push('serial-a');
	t.pass();
});

test.serial('serial-b', t => {
	order.push('serial-b');
	t.pass();
});

for (const title of ['first', 'second', 'third', 'fourth', 'fifth']) {
	test(title, t => {
		order.push(title);
		t.pass();
	});
}

test.after.always(() => {
	console.log(`ORDER:${order.join('|')}`);
});
