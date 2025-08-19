import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Table, Button, Form, Container } from "react-bootstrap";

const ProductList = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProduct();
    }, []);

    const getProduct = async () => {
        let result = await fetch("http://localhost:5000/products", {
            headers: {
                authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
            },
        });
        result = await result.json();
        setProducts(result);
    };

    const handleDelete = async (id) => {
        let response = await fetch(`http://localhost:5000/product/${id}`, {
            method: "DELETE",
            headers: {
                authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
            },
        });
        let result = await response.json();
        if (result) {
            getProduct();
        }
    };

    const searchHandle = async (event) => {
        let key = event.target.value;
        if (key) {
            let result = await fetch(`http://localhost:5000/search/${key}`, {
                headers: {
                    authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
                },
            });
            result = await result.json();
            if (result) {
                setProducts(result);
            }
        } else {
            getProduct();
        }
    };

    return (
        <Container>
            <h1 className="text-center my-4">Product List</h1>
            <Form.Control
                type="text"
                placeholder="Search Product"
                onChange={searchHandle}
                className="mb-3"
            />
            <Table striped bordered hover responsive>
                <thead className="table-primary">
                    <tr>
                        <th>S. No</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Company</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length > 0 ? (
                        products.map((item, index) => (
                            <tr key={item._id}>
                                <td>{index + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.category}</td>
                                <td>{item.company}</td>
                                <td>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        onClick={() => handleDelete(item._id)}
                                        className="me-2"
                                    >
                                        Delete
                                    </Button>
                                    <Link to={`/update/${item._id}`}>
                                        <Button variant="primary" size="sm">
                                            Update
                                        </Button>
                                    </Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="text-center text-danger">
                                No Result Found
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
        </Container>
    );
};

export default ProductList;
