import { Form, Input, Button } from "antd";

export default function CustomForm() {
    const [form] = Form.useForm();

    const onFinish = (values) => {
        console.log("Дані форми:", values);
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            style={{ maxWidth: 400, margin: "20px auto" }}
        >
            <Form.Item
                name="name"
                label="Ім'я"
                rules={[{ required: true, message: "Введіть ім’я" }]}
            >
                <Input placeholder="Ваше ім’я" />
            </Form.Item>

            <Form.Item
                name="email"
                label="Електронна пошта"
                rules={[
                    { required: true, message: "Введіть email" },
                    { type: "email", message: "Некоректний email" },
                ]}
            >
                <Input placeholder="example@gmail.com" />
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit" block>
                    Відправити
                </Button>
            </Form.Item>
        </Form>
    );
}