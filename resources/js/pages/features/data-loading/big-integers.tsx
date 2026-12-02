import { Head, Link, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { bigIntegers, submitBigInteger } from '@/wayfinder/App/Http/Controllers/Feature/DataLoadingController';

type BigIntegersPageProps = {
    preserve: boolean;
    orderId: bigint | number;
    expectedOrderId: string;
    customerId: number;
};

export default function BigIntegers({ preserve, orderId, expectedOrderId, customerId }: BigIntegersPageProps) {
    const { t } = useTranslation();
    const { flash } = usePage();

    const isExact = String(orderId) === expectedOrderId;
    const receivedOrderId = typeof flash.receivedOrderId === 'string' ? flash.receivedOrderId : undefined;

    function submitOrderId() {
        router.post(submitBigInteger.url(), { id: orderId }, { preserveScroll: true });
    }

    return (
        <>
            <Head title={t('Big Integers')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Big Integers" docs="advanced/big-integers" controller="app/Http/Controllers/Feature/DataLoadingController.php">
                    JavaScript rounds integers outside its safe range while parsing JSON. With <code className="text-xs">preserveBigIntegers()</code>{' '}
                    they arrive as native <code className="text-xs">BigInt</code> values instead.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Server Setting"
                        badge="v3.8"
                        description="Toggle big integer support for this response and watch the order ID change."
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Button
                                    size="sm"
                                    variant={preserve ? 'default' : 'outline'}
                                    nativeButton={false}
                                    render={<Link href={bigIntegers({ query: { preserve: 1 } })} preserveScroll />}
                                >
                                    Enabled
                                </Button>
                                <Button
                                    size="sm"
                                    variant={preserve ? 'outline' : 'default'}
                                    nativeButton={false}
                                    render={<Link href={bigIntegers({ query: { preserve: 0 } })} preserveScroll />}
                                >
                                    Disabled
                                </Button>
                            </div>

                            <CodeBlock
                                title="Controller:"
                                code={`
                                    return Inertia::render('Orders/Show', [
                                        'orderId' => 900719925474099988,
                                    ])->preserveBigIntegers();
                                `}
                            />

                            <p className="text-xs text-muted-foreground">
                                You may also enable it for every response with the <code>preserve_big_integers</code> option in{' '}
                                <code>config/inertia.php</code>.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Received Props" description="What the page component receives from the server.">
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Order ID</span>
                                    <Badge variant={isExact ? 'secondary' : 'destructive'} data-test="order-id-status">
                                        {isExact ? 'Exact' : 'Rounded'}
                                    </Badge>
                                </div>
                                <p className="font-mono text-sm" data-test="order-id">
                                    {String(orderId)}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    typeof: <code data-test="order-id-type">{typeof orderId}</code> · sent as {expectedOrderId}
                                </p>
                            </div>

                            <div className="space-y-1">
                                <span className="text-sm font-medium">Customer ID</span>
                                <p className="font-mono text-sm">{customerId}</p>
                                <p className="text-xs text-muted-foreground">
                                    typeof: <code data-test="customer-id-type">{typeof customerId}</code> · integers within the safe range stay
                                    regular numbers
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        className="lg:col-span-2"
                        title="Submitting Big Integers"
                        description={
                            <>
                                A <code className="text-xs">BigInt</code> submitted through the router is sent as its digits, so the controller
                                receives the exact value.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-3">
                                <Button size="sm" onClick={submitOrderId}>
                                    Submit Order ID
                                </Button>
                                {receivedOrderId && (
                                    <span className="text-sm" data-test="received-order-id">
                                        Server received <code>{receivedOrderId}</code>
                                        <Badge className="ml-2" variant={receivedOrderId === expectedOrderId ? 'secondary' : 'destructive'}>
                                            {receivedOrderId === expectedOrderId ? 'Exact' : 'Rounded'}
                                        </Badge>
                                    </span>
                                )}
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <div data-test="submit-client-code">
                                    <CodeBlock
                                        title="Page component:"
                                        code={`
                                            router.post('/orders', {
                                              id: 900719925474099988n,
                                            })
                                        `}
                                    />
                                </div>
                                <CodeBlock
                                    title="Controller:"
                                    code={`
                                        $request->validate(['id' => ['required', 'integer']]);

                                        $request->integer('id'); // 900719925474099988
                                    `}
                                />
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

BigIntegers.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Big Integers' }],
});
