import { Layout } from "antd";
import AppHeader from "./components/Header";
import CustomForm from "./components/Form";

const { Content } = Layout;

function App() {
    return (
        <Layout>
            <AppHeader />
            <Content style={{ padding: "20px" }}>
                <CustomForm />
            </Content>
        </Layout>
    );
}

export default App;