import React from "react";
import { Form, Input, Button } from "antd";

function EditUserForm({ user, onSave }) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    const updatedUser = {
      ...user,
      name: values.name,
      email: values.email,
      phone: values.phone,
      website: values.website,
    };
    onSave(updatedUser);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={{
        name: user.name,
        email: user.email,
        phone: user.phone,
        website: user.website,
      }}
      onFinish={handleFinish}
    >
      <Form.Item label="Name" name="name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Email" name="email" rules={[{ required: true }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Phone" name="phone">
        <Input />
      </Form.Item>

      <Form.Item label="Website" name="website">
        <Input />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Save
        </Button>
      </Form.Item>
    </Form>
  );
}

export default EditUserForm;
