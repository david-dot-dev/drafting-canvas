import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { generateID } from '../../app/utils/utils';

export default function Index() {
	const router = useRouter();

	useEffect(() => {
		router.push(`/editor/${generateID()}`);
	}, [router]);

	return <></>;
}
