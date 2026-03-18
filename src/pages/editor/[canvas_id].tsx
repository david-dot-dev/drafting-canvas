import { useRouter } from 'next/router';
import { JSX, useEffect } from 'react';
import Persistent from '../../app/utils/persistent';
import { generateID } from '../../app/utils/utils';
import Sheet from '../../app/components/sheet';
import { Canvas } from '../../app/components/canvas/canvas';


export default function Page({ store }: any): JSX.Element {
	const router = useRouter();
	const { canvas_id } = router.query as { canvas_id: string };

	useEffect(() => {
		if (canvas_id === 'undefined') router.push(`/editor/${generateID()}`);
		const canvases = Persistent.load<Canvas[]>('canvases');
		const canvas = canvases.find((canvas) => canvas.id === canvas_id);
		if (canvas) {
			canvas.time = Date.now();
		} else {
			canvases.unshift({
				id: canvas_id,
				label: 'Untitled',
				time: Date.now(),
			});
		}
		Persistent.save('canvases', canvases);
	}, [router, store, canvas_id]);

	return (
		<main>
			<Sheet store={store} />
		</main>
	);
}
