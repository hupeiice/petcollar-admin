import { Input, Select, DatePicker, Button, Space } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

const { RangePicker } = DatePicker;

interface FilterOption {
    label: string;
    value: string;
}

interface FilterBarProps {
    onSearch?: (value: string) => void;
    onFilter?: (value: string) => void;
    onDateChange?: (dates: [string, string] | null) => void;
    filterOptions?: FilterOption[];
    filterPlaceholder?: string;
    searchPlaceholder?: string;
    showDatePicker?: boolean;
}

export default function FilterBar({
    onSearch,
    onFilter,
    onDateChange,
    filterOptions,
    filterPlaceholder = '筛选条件',
    searchPlaceholder = '搜索...',
    showDatePicker = false,
}: FilterBarProps) {
    const handleReset = () => {
        onSearch?.('');
        onFilter?.('');
        onDateChange?.(null);
    };

    return (
        <Space wrap style={{ marginBottom: 16 }}>
            <Input.Search
                placeholder={searchPlaceholder}
                prefix={<SearchOutlined />}
                onSearch={onSearch}
                allowClear
                style={{ width: 250 }}
            />
            {filterOptions && (
                <Select
                    placeholder={filterPlaceholder}
                    allowClear
                    style={{ width: 150 }}
                    options={filterOptions}
                    onChange={onFilter}
                />
            )}
            {showDatePicker && (
                <RangePicker
                    onChange={(dates) => {
                        if (dates && dates[0] && dates[1]) {
                            onDateChange?.([dates[0].toISOString(), dates[1].toISOString()]);
                        } else {
                            onDateChange?.(null);
                        }
                    }}
                />
            )}
            <Button icon={<ReloadOutlined />} onClick={handleReset}>
                重置
            </Button>
        </Space>
    );
}
