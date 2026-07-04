import { useState } from 'react';

interface PaginationParams {
    current: number;
    pageSize: number;
}

interface ApiPagination {
    offset: number;
    limit: number;
}

export function usePagination(initial: PaginationParams = { current: 1, pageSize: 20 }) {
    const [pagination, setPagination] = useState<PaginationParams>(initial);

    const toApiParams = (): ApiPagination => ({
        offset: (pagination.current - 1) * pagination.pageSize,
        limit: pagination.pageSize,
    });

    const onChange = (current: number, pageSize: number) => {
        setPagination({ current, pageSize });
    };

    return { pagination, toApiParams, onChange, setPagination };
}
