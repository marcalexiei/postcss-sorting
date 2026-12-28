/**
 * Sorts nodes without moving anything across barriers: nodes that have no sorting data.
 *
 * @template N, D
 * @param {N[]} nodes
 * @param {(node: N) => D | undefined} getData
 * @param {(a: D, b: D) => number} compare
 * @returns {N[]}
 */
export function sortBetweenBarriers(nodes, getData, compare) {
	let run = 0;

	return nodes
		.map((node) => {
			const data = getData(node);

			// A barrier is alone in its run
			if (!data) {
				run += 2;
			}

			return { node, data, run: data ? run : run - 1 };
		})
		.sort((a, b) => a.run - b.run || (a.data && b.data ? compare(a.data, b.data) : 0))
		.map((item) => item.node);
}
