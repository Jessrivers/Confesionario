using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace ConcesionariaAPI.Models;

public partial class ConcesionariaDbContext : DbContext
{
    public ConcesionariaDbContext()
    {
    }

    public ConcesionariaDbContext(DbContextOptions<ConcesionariaDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Carros> Carros { get; set; }

    public virtual DbSet<Clientes> Clientes { get; set; }

    public virtual DbSet<Cuentas> Cuentas { get; set; }

    public virtual DbSet<Marcas> Marcas { get; set; }

    public virtual DbSet<Sucursales> Sucursales { get; set; }

    public virtual DbSet<Vendedores> Vendedores { get; set; }

    public virtual DbSet<Ventas> Ventas { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        => optionsBuilder.UseSqlServer("name=SqlServerConnection");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Carros>(entity =>
        {
            entity.HasKey(e => e.NoSerie).HasName("PK__Carros__73E977FE25F22FAC");

            entity.Property(e => e.NoSerie)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.Cilindros)
                .HasDefaultValue((byte)4);
            entity.Property(e => e.Color)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.Descripcion)
                .HasMaxLength(1000);
            entity.Property(e => e.Imagen)
                .HasMaxLength(255)
                .IsUnicode(false);
            entity.Property(e => e.Modelo)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Precio).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.Tipo)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasDefaultValue("Carro");
            entity.Property(e => e.Transmision)
                .HasMaxLength(15)
                .IsUnicode(false)
                .HasDefaultValue("Automática");

            entity.HasOne(d => d.IdMarcaNavigation).WithMany(p => p.Carros)
                .HasForeignKey(d => d.IdMarca)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Carros_Marcas");

            entity.HasOne(d => d.IdSucursalNavigation).WithMany(p => p.Carros)
                .HasForeignKey(d => d.IdSucursal)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Carros_Sucursales");
        });

        modelBuilder.Entity<Clientes>(entity =>
        {
            entity.HasKey(e => e.NoCliente).HasName("PK__Clientes__E6378607CC0D6B32");

            entity.Property(e => e.NoCliente)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.Apellidos)
                .HasMaxLength(200)
                .IsUnicode(false);
            entity.Property(e => e.Correo)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Cuentas>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Cuentas__3214EC07DB1A4926");

            entity.HasIndex(e => e.Correo, "UQ__Cuentas__60695A196B5B6B70").IsUnique();

            entity.Property(e => e.Correo)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.NoCliente)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.PasswordHash)
                .HasMaxLength(500)
                .IsUnicode(false);
            entity.Property(e => e.Rol)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasDefaultValue("Cliente");

            entity.HasOne(d => d.NoClienteNavigation).WithMany(p => p.Cuentas)
                .HasForeignKey(d => d.NoCliente)
                .HasConstraintName("FK_Cuentas_Clientes");
        });

        modelBuilder.Entity<Marcas>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Marcas__3214EC073798D3B1");

            entity.HasIndex(e => e.Clave, "UQ__Marcas__E8181E110DE3E9F1").IsUnique();

            entity.Property(e => e.Id).ValueGeneratedOnAdd();
            entity.Property(e => e.Clave)
                .HasMaxLength(15)
                .IsUnicode(false);
            entity.Property(e => e.Logo)
                .HasMaxLength(255)
                .IsUnicode(false);
            entity.Property(e => e.NombreMarca)
                .HasMaxLength(100)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Sucursales>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Sucursal__3214EC07AC21E510");

            entity.Property(e => e.Id).ValueGeneratedOnAdd();
            entity.Property(e => e.Latitud).HasColumnType("decimal(9, 6)");
            entity.Property(e => e.Longitud).HasColumnType("decimal(9, 6)");
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Vendedores>(entity =>
        {
            entity.HasKey(e => e.NoVendedor).HasName("PK__Vendedor__92C169DDC2AD8A00");

            entity.Property(e => e.NoVendedor)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.Apellidos)
                .HasMaxLength(200)
                .IsUnicode(false);
            entity.Property(e => e.Correo)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Ventas>(entity =>
        {
            entity.HasKey(e => e.NoVenta).HasName("PK__Ventas__5B0B9BA96CF3EC78");

            entity.HasIndex(e => e.NoSerie, "UQ__Ventas__73E977FF2E49AAB5").IsUnique();

            entity.Property(e => e.NoVenta)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.Fecha).HasDefaultValueSql("(getdate())");
            entity.Property(e => e.NoCliente)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.NoSerie)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.NoVendedor)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.Precio).HasColumnType("decimal(12, 2)");

            entity.HasOne(d => d.NoClienteNavigation).WithMany(p => p.Ventas)
                .HasForeignKey(d => d.NoCliente)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Ventas_Clientes");

            entity.HasOne(d => d.NoSerieNavigation).WithOne(p => p.Ventas)
                .HasForeignKey<Ventas>(d => d.NoSerie)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Ventas_Carros");

            entity.HasOne(d => d.NoVendedorNavigation).WithMany(p => p.Ventas)
                .HasForeignKey(d => d.NoVendedor)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Ventas_Vendedores");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}