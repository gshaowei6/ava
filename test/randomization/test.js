import test from '@ava/test';

import {cwd, fixture} from '../helpers/exec.js';

const orderFromStdout = result => {
	const match = /ORDER:([a-z-|]+)/.exec(result.stdout + result.stderr);
	return match?.[1].split('|');
};

test('seeded runs randomize in-file test order reproducibly', async t => {
	const options = {cwd: cwd('randomization')};

	const defaultRun = await fixture(['order.js'], options);
	const seededRun = await fixture(['--seed=alpha', 'order.js'], options);
	const repeatedRun = await fixture(['--seed=alpha', 'order.js'], options);
	const differentSeedRun = await fixture(['--seed=bravo', 'order.js'], options);

	const defaultOrder = orderFromStdout(defaultRun);
	const seededOrder = orderFromStdout(seededRun);

	t.deepEqual(seededOrder, orderFromStdout(repeatedRun));
	t.notDeepEqual(seededOrder, defaultOrder);
	t.notDeepEqual(seededOrder, orderFromStdout(differentSeedRun));
});

test('serial tests keep declaration order when seeded', async t => {
	const result = await fixture(['--seed=alpha', 'serial.js'], {cwd: cwd('randomization')});
	const order = orderFromStdout(result);

	t.deepEqual(order.slice(0, 2), ['serial-a', 'serial-b']);
	t.notDeepEqual(order.slice(2), ['first', 'second', 'third', 'fourth', 'fifth']);
});
