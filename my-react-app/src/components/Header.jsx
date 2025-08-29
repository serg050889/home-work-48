import { Layout, Menu } from "antd";

const { Header } = Layout;

export default function AppHeader() {
    return (
        <Header>
            <Menu
                theme="dark"
                mode="horizontal"
                defaultSelectedKeys={["1"]}
                items={[
                    { key: "1", label: "Головна" },
                    { key: "2", label: "Форма" },
                    { key: "3", label: "Контакти" },
                ]}
            />
        </Header>
    );
}