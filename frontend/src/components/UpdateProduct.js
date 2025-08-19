import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Container, Card } from "react-bootstrap";

const UpdateProduct = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [company, setCompany] = useState('');

    const getProductDetails = useCallback(async () => {
        let result = await fetch(`http://localhost:5000/product/${id}`, {
            headers: {
                authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        result = await result.json();
        setName(result.name);
        setPrice(result.price);
        setCategory(result.category);
        setCompany(result.company);
    }, [id]);

    useEffect(() => {
        getProductDetails();
    }, [getProductDetails]);

    const updateProduct = async (e) => {
        e.preventDefault(); // Prevents page reload

        await fetch(`http://localhost:5000/product/${id}`, {
            method: "PUT",
            body: JSON.stringify({ name, price, category, company }),
            headers: {
                'Content-Type': "application/json",
                authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });

        navigate("/");
    };

    return (
        <Container className="d-flex justify-content-center mt-5">
            <Card style={{ width: "30rem" }} className="p-4 shadow">
                <h2 className="text-center mb-4">Update Product</h2>
                <Form onSubmit={updateProduct}>
                    <Form.Group className="mb-3">
                        <Form.Label>Product Name</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter product name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Price</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Category</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Company</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter company"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                        />
                    </Form.Group>

                    <Button variant="primary" className="w-100" type="submit">
                        Update Product
                    </Button>
                </Form>
            </Card>
        </Container>
    );
};

export default UpdateProduct;
