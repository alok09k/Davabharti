'use client'
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { useRouter } from "next/navigation";

interface Product {
    id: number;
    name: string;
    description: string;
    href: string;
    price: string;
    imageSrc: string;
    imageAlt: string;
}

export interface Order {
    number: string;
    href: string;
    invoiceHref: string;
    createdDate: string;
    createdDatetime: string;
    deliveredDate: string;
    deliveredDatetime: string;
    total: string;
    products: Product[];
}

export default function OrderCard({ order }: { order: Order }) {

    const router = useRouter();
    const clickHandler = (id ) => {
        router.push(`/user/orders/${id}`)
    }

    return (
        <div className="border-t border-b border-gray-200 bg-white shadow-xs sm:rounded-lg sm:border">
            {/* Order Header */}
            <div className="flex items-center border-b border-gray-200 p-4 sm:grid sm:grid-cols-4 sm:gap-x-6 sm:p-6">
                <dl className="grid flex-1 grid-cols-2 gap-x-6 text-sm sm:col-span-3 sm:grid-cols-3 lg:col-span-2">
                    <div>
                        <dt className="font-medium text-gray-900">Order number</dt>
                        <dd className="mt-1 text-gray-500">{order.number}</dd>
                    </div>
                    <div className="hidden sm:block">
                        <dt className="font-medium text-gray-900">Date placed</dt>
                        <dd className="mt-1 text-gray-500">
                            <time dateTime={order.createdDatetime}>{order.createdDate}</time>
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-900">Total amount</dt>
                        <dd className="mt-1 font-medium text-gray-900">{order.total}</dd>
                    </div>
                </dl>

                {/* Mobile Menu */}
                <div className="flex justify-end lg:hidden">
                    <Menu as="div" className="relative">
                        <MenuButton className="relative flex items-center text-gray-400 hover:text-gray-500">
                            <span className="absolute -inset-2" />
                            <EllipsisVerticalIcon aria-hidden="true" className="size-6" />
                        </MenuButton>

                        <MenuItems
                            transition
                            className="absolute right-0 z-10 mt-2 w-40 origin-bottom-right rounded-md bg-white shadow-lg ring-1 ring-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                        >
                            <div className="py-1">
                                <MenuItem>
                                    <a
                                        href={order.href}
                                        className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900"
                                    >
                                        View
                                    </a>
                                </MenuItem>
                                <MenuItem>
                                    <a
                                        href={order.invoiceHref}
                                        className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900"
                                    >
                                        Invoice
                                    </a>
                                </MenuItem>
                            </div>
                        </MenuItems>
                    </Menu>
                </div>

                {/* Desktop Buttons */}
                <div className="hidden lg:col-span-2 lg:flex lg:items-center lg:justify-end lg:space-x-4">
                    <a
                        href={order.href}
                        className="flex items-center justify-center rounded-md border border-gray-300 bg-white px-2.5 py-2 text-sm font-medium text-gray-700 shadow-xs hover:bg-gray-50"
                    >
                        View Order
                    </a>
                    <a
                        href={order.invoiceHref}
                        className="flex items-center justify-center rounded-md border border-gray-300 bg-white px-2.5 py-2 text-sm font-medium text-gray-700 shadow-xs hover:bg-gray-50"
                    >
                        View Invoice
                    </a>
                </div>
            </div>

            {/* Products */}
            <ul role="list" className="divide-y divide-gray-200">
                {order.products.map((product) => (
                    <li key={product.id} className="p-4 sm:p-6">
                        <div className="flex items-center sm:items-start">
                            <div className="size-20 shrink-0 overflow-hidden rounded-lg bg-gray-200 sm:size-40">
                                <img
                                    alt={product.imageAlt}
                                    src={product.imageSrc}
                                    className="size-full object-cover cursor-pointer"
                                    onClick={() => clickHandler(product.id)}
                                />
                            </div>
                            <div className="ml-6 flex-1 text-sm">
                                <div className="font-medium text-gray-900 sm:flex sm:justify-between">
                                    <h5>{product.name}</h5>
                                    <p className="mt-2 sm:mt-0">{product.price}</p>
                                </div>
                                <p className="hidden text-gray-500 sm:mt-2 sm:block">
                                    {product.description}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 sm:flex sm:justify-between">
                            <div className="flex items-center">
                                <CheckCircleIcon aria-hidden="true" className="size-5 text-green-500" />
                                <p className="ml-2 text-sm font-medium text-gray-500">
                                    Delivered on{" "}
                                    <time dateTime={order.deliveredDatetime}>{order.deliveredDate}</time>
                                </p>
                            </div>

                            <div className="mt-6 flex items-center divide-x divide-gray-200 border-t border-gray-200 pt-4 text-sm font-medium sm:mt-0 sm:ml-4 sm:border-none sm:pt-0">
                                <div className="flex flex-1 justify-center pr-4">
                                    <a
                                        href={product.href}
                                        className="whitespace-nowrap text-primary"
                                    >
                                        View product
                                    </a>
                                </div>
                                <div className="flex flex-1 justify-center pl-4">
                                    <a href="#" className="whitespace-nowrap text-primary ">
                                        Buy again
                                    </a>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
